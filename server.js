const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const cors = require('cors');
const path = require('path');

const app = express();
const port = process.env.PORT || 3000;

app.use(cors());
app.use(express.static(path.join(__dirname, 'public')));
app.use(express.json());

const db = new sqlite3.Database('./database.sqlite');

app.get('/api/translations', (req, res) => {
    db.all("SELECT * FROM translations", (err, rows) => {
        if (err) return res.status(500).json({ error: err.message });
        const translations = { en: {}, hi: {}, kn: {} };
        rows.forEach(row => {
            translations.en[row.key] = row.en;
            translations.hi[row.key] = row.hi;
            translations.kn[row.key] = row.kn;
        });
        res.json(translations);
    });
});

app.get('/api/cards', (req, res) => {
    db.all("SELECT * FROM cards", (err, cardRows) => {
        if (err) return res.status(500).json({ error: err.message });
        
        db.all("SELECT * FROM card_details", (err, detailRows) => {
             if (err) return res.status(500).json({ error: err.message });
             
             const cards = cardRows.map(c => {
                 const details = detailRows.filter(d => d.card_id === c.id);
                 const trusted = details.filter(d => d.category === 'trusted');
                 const risk = details.filter(d => d.category === 'risk');
                 const steps = details.filter(d => d.category === 'steps');
                 
                 return {
                     id: c.id,
                     color: c.color,
                     icon: c.icon,
                     img: c.img,
                     name: { en: c.name_en, hi: c.name_hi, kn: c.name_kn },
                     trusted: {
                         en: trusted.map(d => d.text_en),
                         hi: trusted.map(d => d.text_hi),
                         kn: trusted.map(d => d.text_kn)
                     },
                     risk: {
                         en: risk.map(d => d.text_en),
                         hi: risk.map(d => d.text_hi),
                         kn: risk.map(d => d.text_kn)
                     },
                     steps: {
                         en: steps.map(d => d.text_en),
                         hi: steps.map(d => d.text_hi),
                         kn: steps.map(d => d.text_kn)
                     }
                 };
             });
             res.json(cards);
        });
    });
});

app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
});
