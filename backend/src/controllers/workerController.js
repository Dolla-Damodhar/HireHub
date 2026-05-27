import db from '../../database.js';
import { notifyWorkerForOpenMatchingJobs } from '../services/notificationService.js';

export const getWorkerNotifications = (req, res) => {
  const workerId = req.params.workerId;
  const sql = `
    SELECT
      n.*,
      j.title,
      j.work_type,
      j.location,
      j.budget,
      j.people_needed,
      j.additional_notes,
      j.skills_required,
      j.status as job_status,
      o.full_name as owner_name,
      o.phone_number as owner_phone,
      o.email as owner_email,
      o.work_type as owner_work_type
    FROM notifications n
    JOIN jobs j ON n.job_id = j.id
    JOIN users o ON j.owner_id = o.id
    WHERE n.worker_id = ?
      AND COALESCE(n.recipient_role, 'worker') = 'worker'
      AND j.status = 'open'
      AND COALESCE(n.status, 'pending') = 'pending'
    ORDER BY n.created_at DESC
  `;

  notifyWorkerForOpenMatchingJobs(workerId, (err) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }

    db.all(sql, [workerId], (err, rows) => {
      if (err) {
        return res.status(500).json({ error: err.message });
      }
      res.json(rows);
    });
  });
};

export const markWorkerNotificationRead = (req, res) => {
  const { id } = req.body;
  db.run('UPDATE notifications SET is_read = 1 WHERE id = ?', [id], function(err) {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.json({ message: 'Notification marked as read.' });
  });
};

export const rejectWorkerNotification = (req, res) => {
  const { id, worker_id } = req.body;

  if (!id || !worker_id) {
    return res.status(400).json({ error: 'Notification id and worker id are required.' });
  }

  db.run(
    "UPDATE notifications SET status = 'rejected', is_read = 1 WHERE id = ? AND worker_id = ?",
    [id, worker_id],
    function(err) {
      if (err) {
        return res.status(500).json({ error: err.message });
      }
      if (this.changes === 0) {
        return res.status(404).json({ error: 'Notification not found.' });
      }
      res.json({ message: 'Job notification rejected.' });
    }
  );
};

export const getActiveJob = (req, res) => {
  const workerId = req.params.workerId;
  const sql = `
    SELECT j.*, ja.status as assignment_status, o.full_name as owner_name, o.phone_number as owner_phone, o.email as owner_email
    FROM job_assignments ja
    JOIN jobs j ON ja.job_id = j.id
    JOIN users o ON j.owner_id = o.id
    WHERE ja.worker_id = ? AND ja.status != 'paid'
    ORDER BY ja.assigned_at DESC
    LIMIT 1
  `;
  db.get(sql, [workerId], (err, row) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.json(row || null);
  });
};

export const getWorkerHistory = (req, res) => {
  const workerId = req.params.workerId;
  const sql = `
    SELECT j.*, ja.status as assignment_status, ja.updated_at as completed_at, o.full_name as owner_name
    FROM job_assignments ja
    JOIN jobs j ON ja.job_id = j.id
    JOIN users o ON j.owner_id = o.id
    WHERE ja.worker_id = ? AND ja.status = 'paid'
    ORDER BY ja.updated_at DESC
  `;
  db.all(sql, [workerId], (err, rows) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.json(rows);
  });
};
