import { routes } from './routes';

const parseRoute = (routePath, actualPath) => {
  const routeParts = routePath.split('/').filter(Boolean);
  const urlParts = actualPath.split('/').filter(Boolean);

  if (routeParts.length !== urlParts.length && routePath !== '*') {
    return null;
  }

  const params = {};

  for (let i = 0; i < routeParts.length; i++) {
    if (routeParts[i].startsWith(':')) {
      const paramName = routeParts[i].slice(1);
      params[paramName] = urlParts[i];
    } else if (routeParts[i] !== urlParts[i]) {
      return null;
    }
  }

  return params;
};

const navigateTo = url => {
  history.pushState(null, null, url);
  router();
};

const router = () => {
  const path = window.location.pathname;

  for (const route of routes) {
    const params = parseRoute(route.path, path);
    if (params !== null) {
      document.getElementById('app').innerHTML = route.view(params);
      return;
    }
  }

  // Error 404
  const notFound = routes.find(r => r.path === '*');
  document.getElementById('app').innerHTML = notFound.view();
};

document.addEventListener('click', event => {
  if (event.target.matches('[data-link]')) {
    event.preventDefault()
    navigateTo(event.target.href)
  }
})

// Browser Back/forward button
window.addEventListener('popstate', router);

// Initial route
window.addEventListener('DOMContentLoaded', router);
