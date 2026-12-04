import express from 'express';
import { testException, testLogs, testRejection } from './diagnostics.controller.js';

const diagnosticsRouter = express.Router();

diagnosticsRouter.get('/test-logs', testLogs);

if (process.env.NODE_ENV !== 'production') {
  diagnosticsRouter.get('/test-exception', testException);
  diagnosticsRouter.get('/test-rejection', testRejection);
}

export default diagnosticsRouter;
