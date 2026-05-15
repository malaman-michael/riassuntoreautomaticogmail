import express from 'express';
import { ensureAuthenticated } from '../middleware/auth.js';
import { getRecentEmails } from '../services/gmail.js';
import { summarizeEmail } from '../services/openai.js';

const router = express.Router();

// GET /emails/latest
router.get('/latest', ensureAuthenticated, async (req, res) => {
  try {
    const accessToken = req.user.accessToken;
    const emails = await getRecentEmails(accessToken, 5);
    res.json(emails);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Errore nel recupero email' });
  }
});

// POST /emails/summarize/:id
router.post('/summarize/:id', ensureAuthenticated, async (req, res) => {
  try {
    const emailId = req.params.id;
    // Per semplicità recuperiamo di nuovo le email (in produzione lo caching)
    const accessToken = req.user.accessToken;
    const emails = await getRecentEmails(accessToken, 20);
    const email = emails.find(e => e.id === emailId);
    if (!email) {
      return res.status(404).json({ error: 'Email non trovata' });
    }
    const summary = await summarizeEmail(email.bodyText);
    res.json({ summary });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Errore nel riassunto' });
  }
});

export default router;