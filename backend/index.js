const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');

const app = express();

app.use(cors());
app.use(express.json());

const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'db_english_club'
});

db.connect((err) => {
    if (err) throw err;
    console.log('Database MySQL Berhasil Terkoneksi!');
});

app.get('/api/articles', (req, res) => {
    db.query('SELECT * FROM articles ORDER BY created_at DESC', (err, results) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json(results);
    });
});

app.post('/api/articles', (req, res) => {
    const { author, title, content } = req.body;
    db.query('INSERT INTO articles (author, title, content) VALUES (?, ?, ?)', 
        [author, title, content], (err, result) => {
            if (err) return res.status(500).json({ error: err.message });
            res.json({ message: 'Materi berhasil ditambahkan!', id: result.insertId });
    });
});

app.put('/api/articles/:id', (req, res) => {
    const { title, content } = req.body;
    db.query('UPDATE articles SET title = ?, content = ? WHERE id = ?', 
        [title, content, req.params.id], (err, result) => {
            if (err) return res.status(500).json({ error: err.message });
            res.json({ message: 'Materi berhasil diperbarui!' });
    });
});

app.delete('/api/articles/:id', (req, res) => {
    db.query('DELETE FROM articles WHERE id = ?', [req.params.id], (err) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json({ message: 'Materi berhasil dihapus!' });
    });
});

app.get('/api/articles/:articleId/comments', (req, res) => {
    db.query('SELECT * FROM comments WHERE article_id = ? ORDER BY id ASC', 
        [req.params.articleId], (err, results) => {
            if (err) return res.status(500).json({ error: err.message });
            res.json(results);
    });
});

app.post('/api/articles/:articleId/comments', (req, res) => {
    const { author, content } = req.body;
    db.query('INSERT INTO comments (article_id, author, content) VALUES (?, ?, ?)', 
        [req.params.articleId, author, content], (err, result) => {
            if (err) return res.status(500).json({ error: err.message });
            res.json({ message: 'Komentar berhasil ditambahkan!', id: result.insertId });
    });
});

app.get('/api/events', (req, res) => {
    db.query('SELECT * FROM events ORDER BY event_date ASC', (err, results) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json(results);
    });
});

app.post('/api/events', (req, res) => {
    const { event_name, event_date, location, description } = req.body;
    db.query('INSERT INTO events (event_name, event_date, location, description) VALUES (?, ?, ?, ?)', 
        [event_name, event_date, location, description], (err, result) => {
            if (err) return res.status(500).json({ error: err.message });
            res.json({ message: 'Event berhasil ditambahkan!', id: result.insertId });
    });
});

app.delete('/api/events/:id', (req, res) => {
    db.query('DELETE FROM events WHERE id = ?', [req.params.id], (err) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json({ message: 'Event berhasil dihapus!' });
    });
});

app.listen(8080, '0.0.0.0', () => {
    console.log('Server Backend Express berjalan di http://localhost:8080');
});