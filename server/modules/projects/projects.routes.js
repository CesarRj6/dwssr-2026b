import express from 'express';
import { showDashboard, showCreateForm } from './projects.controller.js';

const projectsRouter = express.Router();

// GET '/projects'
projectsRouter.get('/', showDashboard);

// GET '/projects/create'
projectsRouter.get('/create', showCreateForm);

export default projectsRouter;