import createError from 'http-errors';
import express from 'express';
import path, { dirname } from 'node:path';
import cookieParser from 'cookie-parser';
import morgan from 'morgan';
import { fileURLToPath } from 'node:url';

 
import addRoutes from '#routes/index.js';
import configureHandlebars from './lib/handlebars.js';
import logger from './lib/winston.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

logger.info('🛠️ Creando backend');
const app = express();

configureHandlebars(app);

app.use(
  morgan('dev', {
    stream: {
      write: (msg) => logger.info(msg.trim()),
    },
  }),
);

app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());

app.use(express.static(path.join(__dirname, '..', 'dist')));

logger.info('🛠️ Creando servidor de Archivos Estáticos');
app.use(express.static(path.join(__dirname, '../public')));

logger.info('🗺️ Registrando rutas');
addRoutes(app);

app.use((req, res, next) => {
  next(createError(404));
});

app.use((err, req, res, _next) => {
  res.locals.message = err.message;
  res.locals.error = req.app.get('env') === 'development' ? err : {};

  res.status(err.status || 500);
  res.render('error');
});

export default app;