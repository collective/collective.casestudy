import type { ConfigType } from '@plone/registry';
import VocabularyTermsWidget from '../components/Widgets/VocabularyTermsWidget';

/**
 * The widget the backend asks for on the vocabularies of the control panel,
 * through `frontendOptions={"widget": "vocabulary_terms"}`.
 */
export const TERMS_WIDGET = 'vocabulary_terms';

export default function install(config: ConfigType) {
  config.registerWidget({
    key: 'widget',
    definition: { [TERMS_WIDGET]: VocabularyTermsWidget },
  });

  return config;
}
