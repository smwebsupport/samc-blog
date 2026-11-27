import type { Core } from '@strapi/strapi';

const allowedMediaTypes = [
  'image/*',
  'video/*',
  'audio/*',
  'application/pdf',
  'application/msword',
  'application/vnd.openxmlformats-officedocument.*',
  'text/plain',
  'text/csv',
];

const deniedTypes = [
  'image/svg+xml',
  'application/vnd.microsoft.portable-executable',
  'application/x-msdownload',
  'application/x-msdos-program',
  'application/x-executable',
  'application/x-dosexec',
  'application/x-sh',
  'text/x-shellscript',
  'application/x-mach-binary',
];

const tiptapConfig = {
  theme: {
    // Color palette for text color, highlight and table cell background
    colors: [
      { label: 'Black', color: '#000000' },
      { label: 'Dark gray', color: '#4A4A4A' },
      { label: 'Gray', color: '#A0AEC0' },
      { label: 'Red', color: '#E53E3E' },
      { label: 'Orange', color: '#DD6B20' },
      { label: 'Yellow', color: '#ECC94B' },
      { label: 'Green', color: '#38A169' },
      { label: 'Blue', color: '#3182CE' },
      { label: 'Purple', color: '#805AD5' },
      { label: 'White', color: '#FFFFFF' },
    ],
  },
  presets: {
    article: {
      bold: true,
      italic: true,
      underline: true,
      strike: true,
      heading: { levels: [1, 2, 3, 4, 5, 6] },
      bulletList: true,
      orderedList: true,
      blockquote: true,
      link: { HTMLAttributes: { rel: 'noopener noreferrer' } },
      table: true,
      textAlign: true,
      mediaLibrary: { resize: { enabled: true } },
      components: {
        button: true,
        callout: { tones: ['info', 'warning'] },
      },
    },
    full: {
      // Inline formatting
      bold: true,
      italic: true,
      underline: true,
      strike: true,
      code: true,
      superscript: true,
      subscript: true,

      // Blocks
      blockquote: true,
      codeBlock: true,
      bulletList: true,
      orderedList: true,
      heading: { levels: [1, 2, 3, 4, 5, 6] },

      // Links, tables, alignment, colors
      link: { HTMLAttributes: { rel: 'noopener noreferrer' } },
      table: { cellBackground: true },
      textAlign: true,
      textColor: true,
      highlightColor: true,

      // Images from the Strapi Media Library, with resize
      mediaLibrary: { resize: { enabled: true } },

      // Reusable blocks
      components: {
        button: true,
        callout: { tones: ['info', 'warning'] },
      },
    },
  },
};

export default (): Core.Config.Plugin => ({
  'users-permissions': {
    config: {
      jwtManagement: 'refresh',
      sessions: {
        httpOnly: true,
      },
    },
  },

  upload: {
    config: {
      security: {
        allowedTypes: allowedMediaTypes,
        deniedTypes,
      },
    },
  },

  'tiptap-editor': {
    config: tiptapConfig,
  },
});