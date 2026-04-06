import { type InferPageType, loader } from 'fumadocs-core/source';
import { flattenTree, getPageTreeRoots } from 'fumadocs-core/page-tree';
import type { Folder } from 'fumadocs-core/page-tree';
import { docs } from 'collections/server';
import { docsContentRoute, docsRoute } from './shared';
import { i18n } from './i18n';
import { phosphorIconsPlugin } from './phosphor-icons';

export const source = loader({
  i18n,
  source: docs.toFumadocsSource(),
  baseUrl: docsRoute,
  plugins: [phosphorIconsPlugin()],
});

export interface DocSection {
  name: string;
  urlPrefix: string;
}

export function getDocSections(locale?: string): DocSection[] {
  const tree = source.getPageTree(locale);
  return getPageTreeRoots(tree)
    .filter((node): node is Folder => 'type' in node && node.type === 'folder')
    .flatMap((folder) => {
      const name = typeof folder.name === 'string' ? folder.name : '';
      if (!name) return [];
      const items = flattenTree(folder.children);
      const firstUrl = (folder.index ?? items[0])?.url;
      if (!firstUrl) return [];
      const urlPrefix = firstUrl.split('/').slice(0, -1).join('/');
      if (!urlPrefix) return [];
      return [{ name, urlPrefix }];
    });
}

export function getPageMarkdownUrl(page: InferPageType<typeof source>) {
  const segments = [...page.slugs, 'content.md'];

  return {
    segments,
    url: `${docsContentRoute}/${segments.join('/')}`,
  };
}

export async function getLLMText(page: InferPageType<typeof source>) {
  const processed = await page.data.getText('processed');

  return `# ${page.data.title} (${page.url})

${processed}`;
}
