import express from 'express';
import quoteRoutes from './routes/quoteRoutes.js';

const app = express();

app.use(express.json());
app.use("/quotes", quoteRoutes);

export default app;