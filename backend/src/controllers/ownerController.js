import db from '../../database.js';

export const getOwnerJobs = (req, res) => {
  const ownerId = req.params.ownerId;
  const sqlJobs = `
    SELECT j.*, u.full_name as owner_name, u.phone_number as owner_phone, u.email as owner_email
    FROM jobs j
    JOIN users u ON j.owner_id = u.id
    WHERE j.owner_id = ?
    ORDER BY j.created_at DESC
  `;

  db.all(sqlJobs, [ownerId], (err, jobs) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }

    const queryDetails = `
      SELECT
        ja.status as assignment_status,
        ja.assigned_at,
        ja.updated_at,
        u.id as worker_id,
        u.full_name as worker_name,
        u.phone_number as worker_phone,
        u.email as worker_email,
        u.skills as worker_skills,
        u.location as worker_location,
        u.gender as worker_gender,
        u.additional_notes as worker_notes
      FROM job_assignments ja
      JOIN users u ON ja.worker_id = u.id
      WHERE ja.job_id = ?
      ORDER BY ja.assigned_at DESC
      LIMIT 1
    `;

    let completedJobsCount = 0;
    if (jobs.length === 0) return res.json([]);

    jobs.forEach(job => {
      db.get(queryDetails, [job.id], (err, assignment) => {
        if (err) {
          job.assignment = null;
        } else {
          job.assignment = assignment || null;
        }
        completedJobsCount++;
        if (completedJobsCount === jobs.length) {
          res.json(jobs);
        }
      });
    });
  });
};

export const getOwnerNotifications = (req, res) => {
  const ownerId = req.params.ownerId;
  const sql = `
    SELECT
      n.*,
      j.title,
      j.location,
      j.budget,
      j.skills_required,
      j.status as job_status,
      ja.status as assignment_status,
      w.id as worker_id,
      w.full_name as worker_name,
      w.phone_number as worker_phone,
      w.email as worker_email,
      w.skills as worker_skills,
      w.location as worker_location,
      w.gender as worker_gender
    FROM notifications n
    JOIN jobs j ON n.job_id = j.id
    LEFT JOIN job_assignments ja ON ja.job_id = j.id
    LEFT JOIN users w ON ja.worker_id = w.id
    WHERE n.owner_id = ? AND n.recipient_role = 'owner'
    ORDER BY n.created_at DESC
  `;

  db.all(sql, [ownerId], (err, rows) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.json(rows);
  });
};

export const markOwnerNotificationRead = (req, res) => {
  const { id, owner_id } = req.body;

  if (!id || !owner_id) {
    return res.status(400).json({ error: 'Notification id and owner id are required.' });
  }

  db.run(
    "UPDATE notifications SET is_read = 1 WHERE id = ? AND owner_id = ? AND recipient_role = 'owner'",
    [id, owner_id],
    function(err) {
      if (err) {
        return res.status(500).json({ error: err.message });
      }
      if (this.changes === 0) {
        return res.status(404).json({ error: 'Notification not found.' });
      }
      res.json({ message: 'Owner notification marked as read.' });
    }
  );
};
