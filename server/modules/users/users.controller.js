import listUsers from './users.service.js';

export function login(_req, res) {
  res.send('Login de usuario 🚧 Under construction 🚧');
}

export function logout(_req, res) {
  res.send('Logout de usuario 🚧 Under construction 🚧');
}

export function register(_req, res) {
  res.send('Registro de usuario 🚧 Under construction 🚧');
}

export function getUsers(_req, res) {
  const users = listUsers();
  res.json({ data: users });
}
