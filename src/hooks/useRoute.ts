import { useCallback, useEffect, useState } from 'react';
import type { AppViewId } from '../components/DashboardView';

export interface ParsedRoute {
  view: AppViewId;
  slug: string | null;
}

const VIEW_PATHS: Record<AppViewId, string> = {
  dashboard: '/',
  market: '/market',
  curriculum: '/curriculum',
  methods: '/methods',
  workbench: '/analysis-lab',
  glossary: '/glossary',
};

function getBasePrefix(): string {
  const base = import.meta.env.BASE_URL || '/';
  return base.replace(/\/+$/, '');
}

export function parsePathname(pathname: string): ParsedRoute {
  const prefix = getBasePrefix();
  let relative = pathname;
  if (prefix && relative.startsWith(prefix)) {
    relative = relative.slice(prefix.length) || '/';
  }

  const clean = relative.replace(/\/+$/, '') || '/';
  const segments = clean.split('/').filter(Boolean);

  if (segments.length === 0) {
    return { view: 'dashboard', slug: null };
  }

  const [root, subSlug] = segments;

  switch (root) {
    case 'market':
      return { view: 'market', slug: null };
    case 'curriculum':
      return { view: 'curriculum', slug: subSlug ?? null };
    case 'methods':
      return { view: 'methods', slug: subSlug ?? null };
    case 'analysis-lab':
    case 'workbench':
      return { view: 'workbench', slug: null };
    case 'glossary':
      return { view: 'glossary', slug: null };
    default:
      return { view: 'dashboard', slug: null };
  }
}

export function buildPath(view: AppViewId, slug?: string | null): string {
  const prefix = getBasePrefix();
  const base = VIEW_PATHS[view];
  const fullRelative =
    slug && (view === 'curriculum' || view === 'methods')
      ? `${base}/${slug}`
      : base;

  if (!prefix) return fullRelative;
  return fullRelative === '/' ? `${prefix}/` : `${prefix}${fullRelative}`;
}

export function useAppRoute() {
  const [route, setRoute] = useState<ParsedRoute>(() =>
    parsePathname(window.location.pathname)
  );

  useEffect(() => {
    const onPopState = () => {
      setRoute(parsePathname(window.location.pathname));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigate = useCallback((view: AppViewId, slug?: string | null) => {
    const nextPath = buildPath(view, slug);
    if (window.location.pathname !== nextPath) {
      window.history.pushState({}, '', nextPath);
    }
    setRoute({ view, slug: slug ?? null });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  return { route, navigate };
}
