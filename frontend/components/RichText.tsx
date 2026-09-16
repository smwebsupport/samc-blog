"use client";

import {
  BlocksRenderer,
  type BlocksContent,
} from "@strapi/blocks-react-renderer";

export default function RichText({
  content,
}: {
  content: BlocksContent;
}) {
  if (!content) {
    return null;
  }

  return (
    <div className="prose max-w-none">
      <BlocksRenderer
        content={content}
        blocks={{
          paragraph: ({ children }) => (
            <p className="mb-5 leading-8 text-gray-700">
              {children}
            </p>
          ),

          heading: ({ children, level }) => {
            const classes = {
              1: "mb-6 mt-10 text-4xl font-bold",
              2: "mb-5 mt-8 text-3xl font-bold",
              3: "mb-4 mt-6 text-2xl font-semibold",
              4: "mb-3 mt-5 text-xl font-semibold",
              5: "mb-3 mt-4 text-lg font-semibold",
              6: "mb-2 mt-4 text-base font-semibold",
            };

            const className = classes[level];

            switch (level) {
              case 1:
                return <h1 className={className}>{children}</h1>;
              case 2:
                return <h2 className={className}>{children}</h2>;
              case 3:
                return <h3 className={className}>{children}</h3>;
              case 4:
                return <h4 className={className}>{children}</h4>;
              case 5:
                return <h5 className={className}>{children}</h5>;
              case 6:
                return <h6 className={className}>{children}</h6>;
              default:
                return <p>{children}</p>;
            }
          },

          list: ({ children, format }) =>
            format === "ordered" ? (
              <ol className="mb-5 list-decimal pl-6">
                {children}
              </ol>
            ) : (
              <ul className="mb-5 list-disc pl-6">
                {children}
              </ul>
            ),

          quote: ({ children }) => (
            <blockquote className="my-6 border-l-4 pl-5 italic text-gray-600">
              {children}
            </blockquote>
          ),

          code: ({ plainText }) => (
            <pre className="my-6 overflow-x-auto rounded-lg bg-gray-100 p-4">
              <code>{plainText}</code>
            </pre>
          ),

          link: ({ children, url }) => (
            <a
              href={url}
              className="underline"
              target="_blank"
              rel="noopener noreferrer"
            >
              {children}
            </a>
          ),
        }}
        modifiers={{
          bold: ({ children }) => (
            <strong>{children}</strong>
          ),
          italic: ({ children }) => (
            <em>{children}</em>
          ),
          underline: ({ children }) => (
            <u>{children}</u>
          ),
          strikethrough: ({ children }) => (
            <del>{children}</del>
          ),
          code: ({ children }) => (
            <code className="rounded bg-gray-100 px-1 py-0.5">
              {children}
            </code>
          ),
        }}
      />
    </div>
  );
}