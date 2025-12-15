// routes/members.js


// GET all members
router.get('/', (req, res) => {
db.all('SELECT * FROM members ORDER BY id DESC', (err, rows) => {
if (err) return res.status(500).json({ error: err.message });
res.json(rows);
});
});


// GET one
router.get('/:id', (req, res) => {
const id = req.params.id;
db.get('SELECT * FROM members WHERE id = ?', [id], (err, row) => {
if (err) return res.status(500).json({ error: err.message });
if (!row) return res.status(404).json({ error: 'Member not found' });
res.json(row);
});
});


// CREATE
router.post('/', (req, res) => {
const { name, age, membership_type, start_date, active } = req.body;
const stmt = db.prepare('INSERT INTO members (name, age, membership_type, start_date, active) VALUES (?, ?, ?, ?, ?)');
stmt.run(name, age || null, membership_type || '', start_date || '', active ? 1 : 0, function (err) {
if (err) return res.status(500).json({ error: err.message });
const newId = this.lastID;
db.get('SELECT * FROM members WHERE id = ?', [newId], (err2, row) => {
if (err2) return res.status(500).json({ error: err2.message });
res.status(201).json(row);
});
});
});


// UPDATE
router.put('/:id', (req, res) => {
const id = req.params.id;
const { name, age, membership_type, start_date, active } = req.body;
db.run(
'UPDATE members SET name = ?, age = ?, membership_type = ?, start_date = ?, active = ? WHERE id = ?',
[name, age || null, membership_type || '', start_date || '', active ? 1 : 0, id],
function (err) {
if (err) return res.status(500).json({ error: err.message });
if (this.changes === 0) return res.status(404).json({ error: 'Member not found' });
db.get('SELECT * FROM members WHERE id = ?', [id], (err2, row) => {
if (err2) return res.status(500).json({ error: err2.message });
res.json(row);
});
}
);
});


// DELETE
router.delete('/:id', (req, res) => {
const id = req.params.id;
db.run('DELETE FROM members WHERE id = ?', [id], function (err) {
if (err) return res.status(500).json({ error: err.message });
if (this.changes === 0) return res.status(404).json({ error: 'Member not found' });
res.json({ success: true });
});
});


module.exports = router;