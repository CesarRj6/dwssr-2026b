import listUsers from './users.service.js';

export default function getUsers(_req, res) {
  const users = listUsers();
  res.json({ data: users });
}
