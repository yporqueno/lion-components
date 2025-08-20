import '../pages/detail';
import '../pages/home';
import '../pages/404';

export const routes = [
  {
    path: '/',
    view: () => '<home-view></home-view>'
  },
  {
    path: '/detail/:id',
    view: ({ id }) => `<detail-view id="${ id }"></detail-view>`
  },
  {
    path: '*',
    view: () => '<error-view></error-view>'
  }
];
