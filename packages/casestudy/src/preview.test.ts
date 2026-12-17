import { describe, expect, it } from 'vitest';
import {
  getPreviewImageSource,
  getSummaryImageField,
  getSummaryImageSource,
  hasSummaryImage,
} from './preview';
import type { ContentSummary } from './types';

const LINK: ContentSummary = {
  '@id': 'http://localhost:3000/images/shot/',
  title: 'Screenshot',
  image_scales: {
    image: [
      {
        download: '@@images/image-1200-abc.png',
        width: 1200,
        height: 800,
        scales: {
          preview: { download: '@@images/image-400-def.png', width: 400, height: 266 },
        },
      },
    ],
  },
};

describe('getPreviewImageSource', () => {
  it('joins the scale to the linked image', () => {
    expect(getPreviewImageSource(LINK)).toEqual({
      src: 'http://localhost:3000/images/shot/@@images/image-400-def.png',
      width: 400,
      height: 266,
    });
  });

  it('falls back to the original image without the scale', () => {
    expect(getPreviewImageSource(LINK, 'huge')?.src).toBe(
      'http://localhost:3000/images/shot/@@images/image-1200-abc.png',
    );
  });

  it('returns nothing without an image', () => {
    expect(getPreviewImageSource(null)).toBeUndefined();
    expect(
      getPreviewImageSource({ ...LINK, image_scales: null }),
    ).toBeUndefined();
  });
});

describe('summary images', () => {
  const organization: ContentSummary = {
    '@id': '/organizations/acme',
    title: 'Acme',
    image_field: 'preview_image_link',
    image_scales: {
      preview_image_link: [
        {
          download: '@@images/image-600.png',
          base_path: '/images/acme-logo',
          scales: { preview: { download: '@@images/image-400.png' } },
        },
      ],
    },
  };

  it('uses preview_image_link without an image_field', () => {
    expect(getSummaryImageField({ '@id': '/a', title: 'A' })).toBe(
      'preview_image_link',
    );
    expect(getSummaryImageField(organization)).toBe('preview_image_link');
  });

  it('tells whether a summary has an image', () => {
    expect(hasSummaryImage(organization)).toBe(true);
    expect(hasSummaryImage({ ...organization, image_scales: null })).toBe(false);
  });

  it('resolves the image against its base_path', () => {
    expect(getSummaryImageSource(organization)?.src).toBe(
      '/images/acme-logo/@@images/image-400.png',
    );
  });

  it('resolves the image against the item without a base_path', () => {
    const item: ContentSummary = {
      '@id': '/case-studies/one/',
      title: 'One',
      image_field: 'image',
      image_scales: { image: [{ download: '@@images/image.png' }] },
    };
    expect(getSummaryImageSource(item, 'great')?.src).toBe(
      '/case-studies/one/@@images/image.png',
    );
  });

  it('keeps an absolute download', () => {
    const item: ContentSummary = {
      '@id': '/one',
      title: 'One',
      image_field: 'image',
      image_scales: { image: [{ download: 'https://cdn.example/one.png' }] },
    };
    expect(getSummaryImageSource(item)?.src).toBe('https://cdn.example/one.png');
  });
});
