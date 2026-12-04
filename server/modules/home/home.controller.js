import getHomeViewModel from './home.service.js';

export default function renderHome(_req, res) {
  const viewModel = getHomeViewModel();
  res.render('index', viewModel);
}
