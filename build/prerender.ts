import { fileURLToPath } from 'node:url';
import { runnerImport, type Plugin, type ViteDevServer } from 'vite';

type Renderer = typeof import('../src/prerender');

const RENDERER = '/src/prerender.tsx';

/**
 * Writes the content into the HTML entry points, so every page can be read,
 * indexed and printed without running JavaScript. It also writes the contact
 * card, which comes from the same content.
 */
export function prerender(): Plugin {
  let built: Promise<Renderer> | undefined;

  async function load(server?: ViteDevServer): Promise<Renderer> {
    if (server) return (await server.ssrLoadModule(RENDERER)) as Renderer;
    built ??= runnerImport<Renderer>(
      fileURLToPath(new URL(`..${RENDERER}`, import.meta.url)),
    ).then(({ module }) => module);
    return built;
  }

  return {
    name: 'prerender',
    transformIndexHtml: {
      order: 'pre',
      async handler(html, { path, server }) {
        const { renderDocument } = await load(server);
        const { lang, head, body } = renderDocument(path);
        // Replacer functions: a `$` in the content must stay a `$`.
        return html
          .replace('<html>', () => `<html lang="${lang}">`)
          .replace('<!--head-->', () => head)
          .replace('<!--body-->', () => body);
      },
    },
    async generateBundle() {
      const { contactCard } = await load();
      this.emitFile({ type: 'asset', ...contactCard });
    },
    configureServer(server) {
      server.middlewares.use((request, response, next) => {
        load(server)
          .then(({ contactCard }) => {
            if (request.url !== `/${contactCard.fileName}`) return next();
            response.setHeader('Content-Type', 'text/vcard; charset=utf-8');
            response.end(contactCard.source);
          })
          .catch(next);
      });
    },
  };
}
