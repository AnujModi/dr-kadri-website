import { prerenderToNodeStream } from 'react-dom/static';
import { StaticRouter } from 'react-router-dom';
import App from './pages/App';
import { HeadCollector } from './utils/head';

export { allRoutes } from './data/allRoutes';
export { practice } from './data/practice';

export async function render(path: string): Promise<{ html: string; head: string }> {
  let head = '';
  const { prelude } = await prerenderToNodeStream(
    <HeadCollector value={html => { head = html; }}>
      <StaticRouter location={path}><App /></StaticRouter>
    </HeadCollector>,
    // Emit content in place, not in hidden chunks that need JavaScript to appear.
    { progressiveChunkSize: Number.POSITIVE_INFINITY, onError: error => { throw error; } },
  );
  const chunks: Uint8Array[] = [];
  for await (const chunk of prelude as unknown as AsyncIterable<Uint8Array>) chunks.push(chunk);
  const html = new TextDecoder().decode(await new Blob(chunks as BlobPart[]).arrayBuffer());
  return { html, head };
}
