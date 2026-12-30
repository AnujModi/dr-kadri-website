import { useContext, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { applyHead, HeadCollector, renderHead, type PageHead } from '../utils/head';

export default function SEO(page: PageHead) {
  const { pathname } = useLocation();
  const collect = useContext(HeadCollector);
  const html = renderHead(pathname, page);

  collect?.(html);
  useEffect(() => applyHead(html), [html]);

  return null;
}
