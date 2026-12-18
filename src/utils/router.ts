export type AppRoute = '/' | '/services' | '/about' | '/contact' | '/careers' | '/home-security' | '/business-security' | '/service-areas';

const VALID_ROUTES: AppRoute[] = ['/', '/services', '/about', '/contact', '/careers', '/home-security', '/business-security', '/service-areas'];

export function parseRoute(pathname: string): AppRoute {
  const cleaned = pathname.replace(/\/+$/, '') || '/';
  if (VALID_ROUTES.includes(cleaned as AppRoute)) {
    return cleaned as AppRoute;
  }
  return '/';
}

export function navigateTo(target: string): void {
  const [pathPart, hashPart] = target.split('#');
  const normalizedPath = parseRoute(pathPart || '/');
  const nextUrl = hashPart ? `${normalizedPath}#${hashPart}` : normalizedPath;

  if (window.location.pathname + window.location.hash !== nextUrl) {
    window.history.pushState({}, '', nextUrl);
    window.dispatchEvent(new PopStateEvent('popstate'));
  }

  if (hashPart) {
    requestAnimationFrame(() => {
      setTimeout(() => {
        const el = document.getElementById(hashPart);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 60);
    });
  } else {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}
