import express from 'express'
import { createQuote, getAllQuotes, getQuoteById, getRandomQuote } from '.././controllers/quoteController.js';

const router = express.Router();

router.get('/', getAllQuotes);
router.get('/random', getRandomQuote);
router.get('/:id', getQuoteById);
router.post('/', createQuote);

export default router;