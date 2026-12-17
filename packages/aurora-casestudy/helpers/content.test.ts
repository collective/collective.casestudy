import { describe, expect, it } from 'vitest';
import { hasBlocksToRender } from './content';

describe('hasBlocksToRender', () => {
  it('is false for empty blocks', () => {
    expect(
      hasBlocksToRender({ blocks: {}, blocks_layout: { items: [] } }),
    ).toBe(false);
    expect(hasBlocksToRender({})).toBe(false);
  });

  it('is true for blocks in the layout', () => {
    expect(
      hasBlocksToRender({ blocks: { a: {} }, blocks_layout: { items: ['a'] } }),
    ).toBe(true);
  });

  it('counts the nodes of the main document', () => {
    expect(hasBlocksToRender({ blocks: { main: { value: [] } } })).toBe(false);
    expect(hasBlocksToRender({ blocks: { main: { value: [{}] } } })).toBe(true);
  });
});
