import NProgress from 'nprogress';

export function onRouterTransitionStart(url: string) {
  const target = new URL(url, window.location.href);
  const { pathname, search } = window.location;

  if (target.pathname !== pathname || target.search !== search) {
    NProgress.start();
  }
}
