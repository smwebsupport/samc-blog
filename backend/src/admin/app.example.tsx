import type { StrapiApp } from '@strapi/strapi/admin';
import {
  defineRichTextComponent,
  registerRichTextComponent,
} from '@notum-cz/strapi-plugin-tiptap-editor/strapi-admin';
import type { RichTextComponentSchema } from '@notum-cz/strapi-plugin-tiptap-editor/shared';
import { CalloutPreview } from './components/CalloutPreview';

export const calloutSchema: RichTextComponentSchema = {
  name: 'callout',
  label: 'Callout',
  content: 'block+',
  attributes: {
    tone: {
      default: 'info',
      form: {
        type: 'select',
        label: 'Tone',
        options: [
          { value: 'info', label: 'Info' },
          { value: 'warning', label: 'Warning' },
        ],
      },
    },
  },
};

type CalloutAttrs = { tone: 'info' | 'warning' };

const calloutComponent = defineRichTextComponent<CalloutAttrs>({
  ...calloutSchema,
  preview: CalloutPreview,
  defaultAttrs: { tone: 'info' },
});

export default {
  config: { locales: [] },
  register(app: StrapiApp) {
    registerRichTextComponent(calloutComponent);
  },
   bootstrap(app: StrapiApp) {
    console.log(app);
  },
};