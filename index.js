import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import generateThemes from './geminiService.js';

dotenv.config();
const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.post('/themes', async (req, res) => {
    const { entry } = req.body;

    if (!entry) {
        return res.status(400).json({ error: "Journal entry is required." });
    }

    try {
        const themes = await generateThemes(entry);
        res.json(themes);
    } catch (error) {
        console.error('Error generating themes:', error);
        res.status(500).json({ error: 'Failed to generate themes.' });
    }
});

app.get('/', (req, res) => res.send("Journal theme microservice is running"));

app.listen(PORT, () => {
    console.log(`Theme microservice running on port ${PORT}`);
});
