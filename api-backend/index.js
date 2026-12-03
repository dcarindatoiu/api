import express from 'express';
import cors from 'cors';

import usersRoute from './routes/routes.users.js';

const app = express();

app.use(cors());

app.use('/users', usersRoute);

app.get("/", (req, res) => {
  res.setHeader('Content-Type', 'application/json; charset=utf-8')
  res.status(200).send('Welcome to Users API');
});

export default app;