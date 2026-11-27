import type { Schema, Struct } from '@strapi/strapi';

export interface FaqFaq extends Struct.ComponentSchema {
  collectionName: 'components_faq_faqs';
  info: {
    displayName: 'faqs';
  };
  attributes: {
    answer: Schema.Attribute.Text;
    question: Schema.Attribute.String;
  };
}

export interface SeoSeo extends Struct.ComponentSchema {
  collectionName: 'components_seo_seos';
  info: {
    displayName: 'seo';
  };
  attributes: {
    canonicalURL: Schema.Attribute.String;
    keywords: Schema.Attribute.String;
    metaDescription: Schema.Attribute.Text & Schema.Attribute.Required;
    metaImage: Schema.Attribute.String;
    metaTitle: Schema.Attribute.String & Schema.Attribute.Required;
    noFollow: Schema.Attribute.String;
    noIndex: Schema.Attribute.String;
  };
}

export interface TableTable extends Struct.ComponentSchema {
  collectionName: 'components_table_tables';
  info: {
    displayName: 'table';
    icon: 'bulletList';
  };
  attributes: {
    tablehead: Schema.Attribute.String;
  };
}

declare module '@strapi/strapi' {
  export namespace Public {
    export interface ComponentSchemas {
      'faq.faq': FaqFaq;
      'seo.seo': SeoSeo;
      'table.table': TableTable;
    }
  }
}
