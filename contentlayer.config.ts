import { defineDocumentType, makeSource } from 'contentlayer/source-files';
import remarkGfm from 'remark-gfm';
import remarkToc from 'remark-toc';
import rehypeSlug from 'rehype-slug';
import rehypeAutolinkHeadings from 'rehype-autolink-headings';
import { existsSync, readFileSync } from 'node:fs';
import { imageSize } from 'image-size';
import type { Root } from 'hast';
import { visit } from 'unist-util-visit';
import { POST_CATEGORIES } from './src/utils/blog';

function coverPath(slug: string) {
  return (
    ['jpg', 'png', 'webp']
      .map((extension) => `/images/blog/${slug}/01.${extension}`)
      .find((path) => existsSync(`public${path}`)) || '/og.png'
  );
}

function dimensions(src: string) {
  const { width, height } = imageSize(readFileSync(`public${src}`));
  return { width, height };
}

// Markdown photos do not go through next/image. Reserve their actual aspect
// ratios before the browser downloads them, without modifying the MDX or credits.
function rehypePostImages() {
  return (tree: Root) => {
    let first = true;
    visit(tree, 'element', (node) => {
      const src = node.properties?.src;
      if (
        node.tagName !== 'img' ||
        typeof src !== 'string' ||
        !/^\/images\/blog\/[\w-]+\/[\w.-]+\.(?:jpe?g|png|webp)$/i.test(src)
      )
        return;
      node.properties = {
        ...dimensions(src),
        loading: first ? 'eager' : 'lazy',
        decoding: 'async',
        ...node.properties,
      };
      first = false;
    });
  };
}

export const Post = defineDocumentType(() => ({
  name: 'Post',
  filePathPattern: `**/*.mdx`,
  contentType: 'mdx',
  fields: {
    title: {
      type: 'string',
      required: true,
    },
    description: {
      type: 'string',
      required: true,
    },
    keywords: {
      type: 'string',
      required: true,
    },
    created_at: {
      type: 'date',
      required: true,
    },
    modified_at: { type: 'date' },
    category: { type: 'enum', options: [...POST_CATEGORIES] },
    related: { type: 'list', of: { type: 'string' } },
  },
  computedFields: {
    slug: {
      type: 'string',
      resolve: (doc) => doc._raw.flattenedPath,
    },
    image_url: {
      type: 'string',
      resolve: (doc) => coverPath(doc._raw.flattenedPath),
    },
    cover_size: {
      type: 'json',
      resolve: (doc) => dimensions(coverPath(doc._raw.flattenedPath)),
    },
  },
}));

export default makeSource({
  contentDirPath: 'posts',
  documentTypes: [Post],
  mdx: {
    remarkPlugins: [
      remarkGfm,
      [
        remarkToc,
        {
          heading: '목차',
          maxDepth: 4,
          skip: 'Intro',
        },
      ],
    ],
    rehypePlugins: [rehypeSlug, rehypeAutolinkHeadings, rehypePostImages],
  },
});
