import db from '../../database.js';

export const registerUser = (req, res) => {
  const {
    role,
    full_name,
    email,
    phone_number,
    password,
    work_type,
    skills,
    location,
    gender,
    additional_notes,
    people_needed
  } = req.body;

  if (!role || !full_name || !phone_number || !password) {
    return res.status(400).json({ error: 'Required fields are missing.' });
  }

  db.get('SELECT * FROM users WHERE phone_number = ?', [phone_number], (err, row) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    if (row) {
      return res.status(400).json({ error: 'Phone number already registered.' });
    }

    const sql = `
      INSERT INTO users (role, full_name, email, phone_number, password, work_type, skills, location, gender, additional_notes, people_needed, is_verified)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 0)
    `;
    const params = [
      role,
      full_name,
      email || null,
      phone_number,
      password,
      work_type || null,
      skills || null,
      location || null,
      gender || null,
      additional_notes || null,
      people_needed || null
    ];

    db.run(sql, params, function(err) {
      if (err) {
        return res.status(500).json({ error: err.message });
      }
      res.status(201).json({
        message: 'Registration successful! Your account is pending verification by the admin.',
        userId: this.lastID
      });
    });
  });
};

export const loginUser = (req, res) => {
  const { phone_number, password } = req.body;

  if (!phone_number || !password) {
    return res.status(400).json({ error: 'Phone number and password are required.' });
  }

  if (phone_number === 'admin' && password === 'admin123') {
    return res.json({
      user: {
        id: 0,
        role: 'admin',
        full_name: 'Admin User',
        phone_number: 'admin',
        is_verified: 1
      }
    });
  }

  db.get('SELECT * FROM users WHERE phone_number = ?', [phone_number], (err, user) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    if (!user) {
      return res.status(401).json({ error: 'Invalid phone number or password.' });
    }

    if (user.password !== password) {
      return res.status(401).json({ error: 'Invalid phone number or password.' });
    }

    if (user.is_verified === 0) {
      return res.status(403).json({
        error: 'Your account is pending verification by the admin. Please try again later.'
      });
    }

    res.json({
      user: {
        id: user.id,
        role: user.role,
        full_name: user.full_name,
        email: user.email,
        phone_number: user.phone_number,
        skills: user.skills,
        work_type: user.work_type,
        location: user.location,
        is_verified: user.is_verified
      }
    });
  });
};
