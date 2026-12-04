import express from 'express';
import { renderHome, about } from './home.controller.js';

const homeRouter = express.Router();

// GET '/', '/home', '/index'
homeRouter.get(['/', '/home', '/index'], renderHome);

// GET '/about'
homeRouter.get('/about', about);

export default homeRouter;