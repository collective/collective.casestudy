import { useCallback, useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import type { FormWidgetProps } from '@plone/types';
import {
  ObjectListWidget,
  type ObjectListWidgetProps,
} from '@plone/cmsui/components/ObjectListWidget/ObjectListWidget';
import type { ObjectListItem } from '@plone/cmsui/components/ObjectListWidget/objectList';
import { fromRows, toRows } from '@plone-collective/casestudy';

/** The schema of one term: its token and its title. */
export function useTermSchema() {
  const { t } = useTranslation();
  return useMemo(
    () => ({
      title: t('casestudy.term'),
      fieldsets: [
        {
          id: 'default',
          title: t('casestudy.term'),
          fields: ['token', 'title'],
        },
      ],
      properties: {
        token: {
          title: t('casestudy.token'),
          description: t('casestudy.tokenDescription'),
          type: 'string',
        },
        title: {
          title: t('casestudy.title'),
          description: t('casestudy.titleDescription'),
          type: 'string',
        },
      },
      required: ['token', 'title'],
    }),
    [t],
  );
}

/**
 * Edits one of the vocabularies of the control panel: a list of terms, each
 * with a token and a title, in a table. The record keeps `{token, title}`
 * objects: the `@id` that the list needs for each row is added here and
 * taken away before the value goes back to the form.
 */
export default function VocabularyTermsWidget(props: FormWidgetProps<unknown>) {
  const { onChange, value } = props;
  const schema = useTermSchema();
  const rows = useMemo(() => toRows(value), [value]);
  const handleChange = useCallback(
    (next: unknown) => onChange(fromRows(next)),
    [onChange],
  );

  return (
    <ObjectListWidget
      {...(props as unknown as ObjectListWidgetProps)}
      value={rows as unknown as ObjectListItem[]}
      schema={schema}
      layout="table"
      columns={['token', 'title']}
      itemTitle="title"
      onChange={handleChange}
    />
  );
}
