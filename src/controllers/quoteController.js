import quotes from '../data/quotes.js';

export const getAllQuotes = (req, res) => {
    if (quotes.length === 0) {
        return res.status(404).json({
            message: 'Keine Zitate verfügbar'
        });
    }

    return res.status(200).json(quotes);
};

export const getRandomQuote = (req, res) => {
    if(quotes.length === 0) {
        return res.status(404).json({
            message: 'Keine Zitate verfügbar'
        });
    }

    const randomIndex = Math.floor(Math.random() * quotes.length);

    return res.status(200).json(quotes[randomIndex]);
};


export const getQuoteById = (req, res) => {
    const id = parseInt(req.params.id, 10);

    if(Number.isNaN(id)) {
        return res.status(400).json({
            message: 'Ungültige ID'
        });
    }
    const foundQuote = quotes.find((quote) => quote.id === id);

    if(!foundQuote) {
        return res.status(404).json({
            message: `Zitat mit ID ${id} nicht gefunden.`
        });
    }

    return res.status(200).json(foundQuote);
};


export const createQuote = (req, res) => {
    const text = req.body.text?.trim();
    const author = req.body.author?.trim();

    if(!text) {
        return res.status(400).json({
            message: 'Text benötigt'
        })
    }
    if(!author) {
        return res.status(400).json({
            message: 'Author benötigt'
        })
    }

    const newId = quotes.length > 0
        ? Math.max(...quotes.map((quote) => quote.id)) + 1
        : 1;
    const newQuote = {
        id: newId,
        text,
        author
    };

    quotes.push(newQuote);

    res.status(201).json(newQuote);
};