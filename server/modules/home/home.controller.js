import getHomeViewModel from './home.service.js';

export function about(_req, res) {
  res.send('⚠️ UNDER CONSTRUCTION: GET /about ⚠️');
}

export function renderHome(_req, res) {
  const viewModel = getHomeViewModel();
  res.render('index', viewModel);
}
