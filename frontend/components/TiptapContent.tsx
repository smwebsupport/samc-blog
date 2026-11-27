import { Node } from "@tiptap/core";
import StarterKit from "@tiptap/starter-kit";
import Image from "@tiptap/extension-image";
import { TableCell, TableHeader, TableKit } from "@tiptap/extension-table";
import TextAlign from "@tiptap/extension-text-align";
import { Color } from "@tiptap/extension-color";
import { TextStyle } from "@tiptap/extension-text-style";
import Highlight from "@tiptap/extension-highlight";
import Subscript from "@tiptap/extension-subscript";
import Superscript from "@tiptap/extension-superscript";
import { renderToReactElement } from "@tiptap/static-renderer/pm/react";
import type { NodeProps } from "@tiptap/static-renderer";
import type { Node as PMNode } from "prosemirror-model";
import type { ReactNode } from "react";
import { STRAPI_PUBLIC_URL } from "@/lib/strapi";

// EDIT these after checking the real button attributes in the saved JSON
const BUTTON_ATTRS = ["label", "url", "href", "text", "variant", "openInNewTab"];

const ButtonNode = Node.create({
  name: "button",
  group: "block",
  atom: true,
  addAttributes() {
    return Object.fromEntries(BUTTON_ATTRS.map((a) => [a, { default: null }]));
  },
});

const CalloutNode = Node.create({
  name: "callout",
  group: "block",
  content: "block+",
  addAttributes() {
    return { tone: { default: "info" } };
  },
});

const StrapiImage = Image.extend({
  addAttributes() {
    return {
      ...this.parent?.(),
      "data-align": { default: null },
      "data-asset-id": { default: null },
      caption: { default: null },
    };
  },
});

const withBackground = {
  backgroundColor: {
    default: null,
    parseHTML: (element: HTMLElement) => element.style.backgroundColor || null,
    renderHTML: (attributes: { backgroundColor?: string | null }) =>
      attributes.backgroundColor
        ? { style: `background-color: ${attributes.backgroundColor}` }
        : {},
  },
};

const extensions = [
  StarterKit,
  StrapiImage,
  TableKit.configure({ tableCell: false, tableHeader: false }),
  TableCell.extend({
    addAttributes() {
      return { ...this.parent?.(), ...withBackground };
    },
  }),
  TableHeader.extend({
    addAttributes() {
      return { ...this.parent?.(), ...withBackground };
    },
  }),
  TextAlign.configure({ types: ["heading", "paragraph"] }),
  TextStyle,
  Color,
  Highlight.configure({ multicolor: true }),
  Subscript,
  Superscript,
  ButtonNode,
  CalloutNode,
];

type P = NodeProps<PMNode, ReactNode | ReactNode[]>;

function getImageDimension(value: unknown): number | undefined {
  const dimension = typeof value === "number" ? value : Number(value);
  return Number.isFinite(dimension) && dimension > 0 ? dimension : undefined;
}

function TiptapImage({ node }: P) {
  const attrs = node.attrs as Record<string, unknown>;
  const source = typeof attrs.src === "string" ? attrs.src.trim() : "";

  if (!source) return null;

  let src = source;
  if (!/^(?:[a-z][a-z\d+.-]*:|\/\/)/i.test(src)) {
    if (!STRAPI_PUBLIC_URL) {
      console.error(
        "Cannot resolve Tiptap image URL: NEXT_PUBLIC_STRAPI_URL is not configured.",
      );
      return null;
    }

    try {
      src = new URL(src, `${STRAPI_PUBLIC_URL}/`).toString();
    } catch (error) {
      console.error("Invalid Tiptap image URL:", error);
      return null;
    }
  }

  return (
    <img
      src={src}
      alt={typeof attrs.alt === "string" ? attrs.alt : ""}
      title={typeof attrs.title === "string" ? attrs.title : undefined}
      width={getImageDimension(attrs.width)}
      height={getImageDimension(attrs.height)}
      data-align={
        typeof attrs["data-align"] === "string"
          ? attrs["data-align"]
          : undefined
      }
    />
  );
}

function getButtonHref(value: unknown): string | null {
  if (typeof value !== "string") return null;

  const rawHref = value.trim();
  const markdownLink = rawHref.match(/^\[[^\]]*\]\((https?:\/\/[^)\s]+)\)$/i);
  const href = (markdownLink?.[1] ?? rawHref).trim();

  if (/^(https?:\/\/|mailto:|tel:)/i.test(href)) return href;
  if (href.startsWith("/") && !href.startsWith("//")) return href;
  if (href.startsWith("#")) return href;
  return null;
}

function Button({ node }: P) {
  const a = node.attrs as Record<string, unknown>;
  const href = getButtonHref(a.url ?? a.href);
  const label =
    typeof a.label === "string" && a.label.trim()
      ? a.label
      : typeof a.text === "string" && a.text.trim()
        ? a.text
        : "Button";
  const variant =
    a.variant === "secondary" || a.variant === "link" ? a.variant : "primary";
  const external = a.openInNewTab === true;
  const className =
    variant === "primary"
      ? "button button-orange tiptap-button tiptap-button-primary"
      : variant === "secondary"
        ? "button button-light tiptap-button tiptap-button-secondary"
        : "tiptap-button-link";

  if (!href) {
    return <span className={className}>{label}</span>;
  }

  return (
    <a
      className={className}
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      {label}
    </a>
  );
}

function Callout({ node, children }: P) {
  return (
    <aside className="callout" data-tone={String(node.attrs.tone)}>
      {children}
    </aside>
  );
}

export default function TiptapContent({ content }: { content: unknown }) {
  if (!content) return null;
  let renderedContent: ReactNode;
  try {
    const documentContent =
      typeof content === "string" ? JSON.parse(content) : content;

    if (!documentContent || typeof documentContent !== "object") {
      throw new Error("TipTap content must be a document object");
    }

    renderedContent = renderToReactElement({
      extensions,
      content: documentContent as never,
      options: {
        nodeMapping: { button: Button, callout: Callout, image: TiptapImage },
      },
    });
  } catch (error) {
    console.error("TipTap render failed:", error);
    return null;
  }

  return <div className="tiptap-content">{renderedContent}</div>;
}
