import { describe, expect, it } from 'vitest';
import { DEFAULT_LAYOUT, LAYOUT_IMAGE_SCALE, resolveLayout } from './layout';

describe('resolveLayout', () => {
  it('keeps a known layout', () => {
    expect(resolveLayout('compact')).toBe('compact');
    expect(resolveLayout('full')).toBe('full');
  });

  it('falls back to the default layout', () => {
    expect(resolveLayout(undefined)).toBe(DEFAULT_LAYOUT);
    expect(resolveLayout('sidebar')).toBe(DEFAULT_LAYOUT);
  });

  it('asks a larger scale for the full layout', () => {
    expect(LAYOUT_IMAGE_SCALE).toEqual({ full: 'great', compact: 'preview' });
  });
});
