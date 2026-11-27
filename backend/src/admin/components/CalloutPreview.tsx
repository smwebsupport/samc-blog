import type { RichTextComponentPreviewProps } from '@notum-cz/strapi-plugin-tiptap-editor/strapi-admin';

type CalloutAttrs = { tone: 'info' | 'warning' };

export function CalloutPreview({ attrs, children }: RichTextComponentPreviewProps<CalloutAttrs>) {
  return (
    <div data-tone={attrs.tone} style={{ borderLeft: '4px solid', padding: '0.5rem 1rem' }}>
      {children}
    </div>
  );
}