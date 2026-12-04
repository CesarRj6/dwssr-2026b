import express from 'express';
import { getUsers, login, logout, register } from './users.controller.js';

const usersRouter = express.Router();

// GET '/users/login'
usersRouter.get('/login', login);

// GET '/users/logout'
usersRouter.get('/logout', logout);

// GET '/users/register'
usersRouter.get('/register', register);

// GET '/users'
usersRouter.get('/', getUsers);

export default usersRouter;