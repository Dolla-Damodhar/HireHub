import db from '../../database.js';
import {
  createOwnerNotificationIfMissing,
  notifyMatchingWorkersForJob
} from '../services/notificationService.js';
import { skillMatches } from '../utils/skillMatcher.js';

export const createJob = (req, res) => {
  const { owner_id, title, work_type, skills_required, people_needed, location, budget, additional_notes } = req.body;

  if (!owner_id || !title || !work_type || !skills_required || !people_needed || !location || !budget) {
    return res.status(400).json({ error: 'Required job fields are missing.' });
  }

  const sql = `
    INSERT INTO jobs (owner_id, title, work_type, skills_required, people_needed, location, budget, additional_notes, status)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, 'open')
  `;
  db.run(sql, [owner_id, title, work_type, skills_required, people_needed, location, budget, additional_notes], function(err) {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    const jobId = this.lastID;

    notifyMatchingWorkersForJob(jobId);

    res.status(201).json({ message: 'Job posted successfully!', jobId });
  });
};

export const payWorker = (req, res) => {
  const { job_id } = req.body;
  db.serialize(() => {
    db.run("UPDATE jobs SET status = 'paid' WHERE id = ?", [job_id]);
    db.run("UPDATE job_assignments SET status = 'paid', updated_at = CURRENT_TIMESTAMP WHERE job_id = ?", [job_id], function(err) {
      if (err) {
        return res.status(500).json({ error: err.message });
      }
      res.json({ message: 'Payment of completed successfully. Worker has been paid.' });
    });
  });
};

export const acceptJob = (req, res) => {
  const { job_id, worker_id } = req.body;

  const jobSql = `
    SELECT j.*, o.full_name as owner_name
    FROM jobs j
    JOIN users o ON j.owner_id = o.id
    WHERE j.id = ?
  `;

  db.get(jobSql, [job_id], (err, job) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    if (!job) {
      return res.status(404).json({ error: 'Job not found.' });
    }
    if (job.status !== 'open') {
      return res.status(400).json({ error: 'Job is no longer open.' });
    }

    db.get("SELECT * FROM users WHERE id = ? AND role = 'worker' AND is_verified = 1", [worker_id], (err, worker) => {
      if (err) {
        return res.status(500).json({ error: err.message });
      }
      if (!worker) {
        return res.status(404).json({ error: 'Verified worker not found.' });
      }

      if (!skillMatches(worker.skills, job.skills_required)) {
        return res.status(400).json({ error: 'Worker skills do not match this request.' });
      }

      db.serialize(() => {
        db.run("UPDATE jobs SET status = 'assigned' WHERE id = ? AND status = 'open'", [job_id], function(err) {
          if (err) {
            return res.status(500).json({ error: err.message });
          }

          if (this.changes === 0) {
            return res.status(409).json({ error: 'Job was already accepted by another worker.' });
          }

          db.run(
            "UPDATE notifications SET status = CASE WHEN worker_id = ? THEN 'accepted' ELSE 'closed' END, is_read = 1 WHERE job_id = ? AND COALESCE(recipient_role, 'worker') = 'worker'",
            [worker_id, job_id]
          );

          db.run(`
            INSERT INTO job_assignments (job_id, worker_id, status)
            VALUES (?, ?, 'accepted')
          `, [job_id, worker_id], function(err) {
            if (err) {
              return res.status(500).json({ error: err.message });
            }

            createOwnerNotificationIfMissing(job.owner_id, job, worker, (err) => {
              if (err) {
                return res.status(500).json({ error: err.message });
              }

              res.json({
                message: 'Job accepted successfully! Owner has been notified.',
                worker: {
                  id: worker.id,
                  full_name: worker.full_name,
                  phone_number: worker.phone_number,
                  email: worker.email,
                  skills: worker.skills,
                  location: worker.location,
                  gender: worker.gender
                }
              });
            });
          });
        });
      });
    });
  });
};

export const updateJobStatus = (req, res) => {
  const { job_id, worker_id, status } = req.body;

  if (!job_id || !worker_id || !status) {
    return res.status(400).json({ error: 'Missing parameters.' });
  }

  db.serialize(() => {
    db.run(
      'UPDATE job_assignments SET status = ?, updated_at = CURRENT_TIMESTAMP WHERE job_id = ? AND worker_id = ?',
      [status, job_id, worker_id]
    );

    let jobStatus = 'assigned';
    if (status === 'in_progress') jobStatus = 'in_progress';
    if (status === 'completed') jobStatus = 'completed';

    db.run('UPDATE jobs SET status = ? WHERE id = ?', [jobStatus, job_id], function(err) {
      if (err) {
        return res.status(500).json({ error: err.message });
      }
      res.json({ message: `Job status updated to ${status}.` });
    });
  });
};
