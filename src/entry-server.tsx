import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import { App } from './App';
import { getRouteSeo, renderSeoHeadTags } from './data/seo';

export function render(pathname: string) {
  const html = renderToString(
    <StrictMode>
      <App initialPath={pathname} />
    </StrictMode>
  );
  const seo = getRouteSeo(pathname);
  const head = renderSeoHeadTags(seo);
  return { html, head };
}
