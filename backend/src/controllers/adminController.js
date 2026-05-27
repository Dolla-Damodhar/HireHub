import db from '../../database.js';
import { notifyWorkerForOpenMatchingJobs } from '../services/notificationService.js';

export const getUnverifiedUsers = (req, res) => {
  db.all('SELECT * FROM users WHERE is_verified = 0 ORDER BY created_at DESC', [], (err, rows) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }

    const owners = rows.filter(user => user.role === 'owner');
    const workers = rows.filter(user => user.role === 'worker');

    res.json({ owners, workers });
  });
};

export const verifyUser = (req, res) => {
  const { id } = req.body;
  db.run('UPDATE users SET is_verified = 1 WHERE id = ?', [id], function(err) {
    if (err) {
      return res.status(500).json({ error: err.message });
    }

    db.get('SELECT role FROM users WHERE id = ?', [id], (err, user) => {
      if (err) {
        return res.status(500).json({ error: err.message });
      }

      if (user?.role === 'worker') {
        notifyWorkerForOpenMatchingJobs(id, (err) => {
          if (err) {
            return res.status(500).json({ error: err.message });
          }
          res.json({ message: 'User successfully verified and matching job notifications were sent.' });
        });
        return;
      }

      res.json({ message: 'User successfully verified.' });
    });
  });
};

export const rejectUser = (req, res) => {
  const { id } = req.body;
  db.run('DELETE FROM users WHERE id = ?', [id], function(err) {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.json({ message: 'User successfully rejected and removed.' });
  });
};

export const getAssignedWorkers = (req, res) => {
  const query = `
    SELECT u.full_name, u.email, u.phone_number, j.budget, j.status 
    FROM job_assignments ja
    JOIN users u ON ja.worker_id = u.id
    JOIN jobs j ON ja.job_id = j.id
    WHERE ja.status = 'paid' OR ja.status = 'completed'
    ORDER BY ja.assigned_at DESC
  `;
  db.all(query, [], (err, rows) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.json(rows);
  });
};
