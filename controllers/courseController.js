const db = require('../config/db');

exports.createCourse = (req, res) => {
  const { code, name, description } = req.body;
  const sql = 'INSERT INTO courses (code, name, description) VALUES (?, ?, ?)';

  db.query(sql, [code, name, description], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    res.status(201).json({ message: 'Course created', id: result.insertId });
  });
};

exports.getAllCourses = (req, res) => {
  db.query('SELECT * FROM courses', (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results);
  });
};

exports.getCourseById = (req, res) => {
  const sql = 'SELECT * FROM courses WHERE id = ?';
  db.query(sql, [req.params.id], (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    if (results.length === 0) return res.status(404).json({ message: 'Course not found' });
    res.json(results[0]);
  });
};

exports.updateCourse = (req, res) => {
  const { code, name, description } = req.body;
  const sql = 'UPDATE courses SET code = ?, name = ?, description = ? WHERE id = ?';
  db.query(sql, [code, name, description, req.params.id], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: 'Course updated' });
  });
};

exports.deleteCourse = (req, res) => {
  const sql = 'DELETE FROM courses WHERE id = ?';
  db.query(sql, [req.params.id], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: 'Course deleted' });
  });
};
