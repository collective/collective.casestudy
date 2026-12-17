import { render } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import VocabularyTermsWidget from './VocabularyTermsWidget';

// The widget adapts the record to cmsui's object list: what it hands the
// list, and what it hands back to the form, is what counts here.
const received: { props?: Record<string, unknown> } = {};
vi.mock('@plone/cmsui/components/ObjectListWidget/ObjectListWidget', () => ({
  ObjectListWidget: (props: Record<string, unknown>) => {
    received.props = props;
    return null;
  },
}));

describe('VocabularyTermsWidget', () => {
  it('gives the list one row with an id per term, in a table', () => {
    render(
      <VocabularyTermsWidget
        name="industries"
        value={[{ token: 'gov', title: 'Government' }, 'ngo|Non-profit']}
        onChange={() => {}}
      />,
    );
    expect(received.props?.value).toEqual([
      { '@id': '0', token: 'gov', title: 'Government' },
      { '@id': '1', token: 'ngo', title: 'Non-profit' },
    ]);
    expect(received.props?.layout).toBe('table');
    expect(received.props?.columns).toEqual(['token', 'title']);
    const schema = received.props?.schema as {
      required: string[];
      properties: Record<string, { title: string }>;
    };
    expect(schema.required).toEqual(['token', 'title']);
    expect(schema.properties.token.title).toBe('Token');
  });

  it('hands the form the terms without their ids', () => {
    const onChange = vi.fn();
    render(
      <VocabularyTermsWidget
        name="industries"
        value={[]}
        onChange={onChange}
      />,
    );
    (received.props?.onChange as (rows: unknown) => void)([
      { '@id': '0', token: 'edu', title: 'Education' },
    ]);
    expect(onChange).toHaveBeenCalledWith([
      { token: 'edu', title: 'Education' },
    ]);
  });
});
