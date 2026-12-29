/**
 * The docs of each block (`*.block.md`) are served by `@blocks-schema` next to
 * its schema. These tests keep the two from drifting apart.
 */
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';
import type { ConfigType } from '@plone/registry';
import type { BlockConfigBase, JSONSchema } from '@plone/types';
import install from '../../config/blocks';

const blocksDir = path.dirname(fileURLToPath(import.meta.url));

const FRONTMATTER = /^---\n([\s\S]*?)\n---\n/;

interface BlockDocs {
  folder: string;
  block: string;
  body: string;
  examples: Record<string, unknown>[];
}

/** Read the `*.block.md` file of each block folder under `components/Blocks`. */
function readBlockDocs(): BlockDocs[] {
  return readdirSync(blocksDir, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => path.join(blocksDir, entry.name, 'docs.block.md'))
    .filter((file) => existsSync(file))
    .map((file) => {
      const text = readFileSync(file, 'utf8');
      const block = text.match(FRONTMATTER)?.[1].match(/^block: (.+)$/m)?.[1];
      return {
        folder: path.basename(path.dirname(file)),
        block: block?.trim() ?? '',
        body: text.replace(FRONTMATTER, '').trim(),
        examples: [...text.matchAll(/```json\n([\s\S]*?)\n```/g)].map(
          ([, json]) => JSON.parse(json) as Record<string, unknown>,
        ),
      };
    });
}

// The registry decides which blocks the add-on has
const { blocksConfig } = install({
  blocks: { blocksConfig: {}, initialBlocks: {} },
  settings: {},
} as unknown as ConfigType).blocks as unknown as {
  blocksConfig: Record<string, BlockConfigBase>;
};
const docs = readBlockDocs();

/** Resolve a block's schema with the arguments `@blocks-schema` passes. */
function resolveSchema(block: BlockConfigBase): JSONSchema {
  const data = { '@type': block.id };
  return (block.blockSchema as unknown as (args: unknown) => JSONSchema)({
    data,
    formData: data,
    props: { data },
  });
}

describe('the docs of the blocks', () => {
  it('has one docs file for each registered block, and for no other', () => {
    expect(docs.map(({ block }) => block).sort()).toEqual(
      Object.keys(blocksConfig).sort(),
    );
  });

  it.each(docs)('$folder names its block with a frontmatter block', (file) => {
    expect(blocksConfig[file.block]).toBeDefined();
    expect(file.block).toBe(blocksConfig[file.block]?.id);
  });

  it.each(docs)('$folder opens with a one-paragraph summary', (file) => {
    // The first paragraph is the description in the list of blocks
    expect(file.body.split(/\n\s*\n/)[0]).toMatch(/^[A-Z]/);
    // The endpoint puts each block under a level 2 heading
    expect(file.body).not.toMatch(/^#{1,2} /m);
  });

  it.each(docs)('$folder has examples of its own block', (file) => {
    expect(file.examples.length).toBeGreaterThan(0);
    expect(file.examples).toContainEqual({ '@type': file.block });
    for (const example of file.examples) {
      expect(example['@type']).toBe(file.block);
    }
  });
});

describe.each(docs)('the block $block', (file) => {
  const block = blocksConfig[file.block] as BlockConfigBase;
  const fields = Object.keys(resolveSchema(block).properties);

  it('explains every field of the schema', () => {
    for (const field of fields) {
      expect(file.body).toContain(`- \`${field}\`: `);
    }
  });

  it('uses every field in an example, and no other', () => {
    const used = new Set(file.examples.flatMap(Object.keys));
    used.delete('@type');
    expect([...used].sort()).toEqual([...fields].sort());
  });
});
