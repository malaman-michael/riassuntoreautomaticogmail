import React, { useState } from 'react';
import api from '../api';

const EmailSummarizer = () => {
  const [emails, setEmails] = useState([]);
  const [loading, setLoading] = useState(false);
  const [summarizingId, setSummarizingId] = useState(null);

  // Carica le ultime 5 email
  const loadEmails = async () => {
    setLoading(true);
    try {
      const res = await api.get('/emails/latest');
      setEmails(res.data);
    } catch (err) {
      console.error(err);
      alert('Errore nel caricamento email');
    }
    setLoading(false);
  };

  // Riassume una singola email
  const summarizeEmail = async (emailId) => {
    setSummarizingId(emailId);
    try {
      const res = await api.post(`/emails/summarize/${emailId}`);
      // Aggiorna l'array delle email con il riassunto ricevuto
      setEmails(prev => prev.map(email => 
        email.id === emailId ? { ...email, summary: res.data.summary } : email
      ));
    } catch (err) {
      console.error(err);
      alert('Errore nel riassunto');
    }
    setSummarizingId(null);
  };

  return (
    <div>
      <button onClick={loadEmails} disabled={loading}>
        {loading ? 'Caricamento...' : '📩 Carica ultime email'}
      </button>

      {emails.length > 0 && (
        <div>
          {emails.map(email => (
            <div key={email.id} style={{ border: '1px solid #ccc', margin: '10px 0', padding: '10px', borderRadius: '8px' }}>
              <strong>📌 {email.subject}</strong><br />
              <em>Da: {email.from}</em>
              <details>
                <summary>📄 Visualizza corpo email</summary>
                <pre style={{ whiteSpace: 'pre-wrap', background: '#f5f5f5', padding: '8px' }}>{email.bodyText}</pre>
              </details>
              {!email.summary ? (
                <button onClick={() => summarizeEmail(email.id)} disabled={summarizingId === email.id}>
                  {summarizingId === email.id ? '🤖 Riassumendo...' : '🔍 Riassumi con GPT'}
                </button>
              ) : (
                <div style={{ marginTop: '10px', background: '#e8f0fe', padding: '8px', borderRadius: '5px' }}>
                  <strong>✨ Riassunto (3 bullet):</strong>
                  <pre style={{ whiteSpace: 'pre-wrap', margin: '5px 0 0 0' }}>{email.summary}</pre>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default EmailSummarizer;