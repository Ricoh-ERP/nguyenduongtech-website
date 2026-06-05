import type { Schema, Struct } from '@strapi/strapi';

export interface SolutionsFeature extends Struct.ComponentSchema {
  collectionName: 'components_solutions_features';
  info: {
    description: '';
    displayName: 'Feature';
    icon: 'bulletList';
  };
  attributes: {
    body: Schema.Attribute.Text;
    icon: Schema.Attribute.String;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SolutionsMetric extends Struct.ComponentSchema {
  collectionName: 'components_solutions_metrics';
  info: {
    description: '';
    displayName: 'Metric';
    icon: 'chartBubble';
  };
  attributes: {
    metric: Schema.Attribute.String & Schema.Attribute.Required;
    unit: Schema.Attribute.String;
    value: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SolutionsUseCase extends Struct.ComponentSchema {
  collectionName: 'components_solutions_use_cases';
  info: {
    description: '';
    displayName: 'Use Case';
    icon: 'briefcase';
  };
  attributes: {
    industry: Schema.Attribute.String & Schema.Attribute.Required;
    outcome: Schema.Attribute.Text & Schema.Attribute.Required;
    problem: Schema.Attribute.Text & Schema.Attribute.Required;
  };
}

declare module '@strapi/strapi' {
  export module Public {
    export interface ComponentSchemas {
      'solutions.feature': SolutionsFeature;
      'solutions.metric': SolutionsMetric;
      'solutions.use-case': SolutionsUseCase;
    }
  }
}
