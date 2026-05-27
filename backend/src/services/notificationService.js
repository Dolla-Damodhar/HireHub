import db from '../../database.js';
import { skillMatches } from '../utils/skillMatcher.js';

const buildNotificationMessage = (job, owner) => (
  `Job Alert! ${owner.full_name} needs a ${job.skills_required} for '${job.title}' in ${job.location}. Budget: ₹${job.budget}.`
);

const buildOwnerAcceptanceMessage = (job, worker) => (
  `${worker.full_name} accepted your request '${job.title}'. You can now track the worker details and job progress.`
);

export const createNotificationIfMissing = (worker, job, owner, done = () => {}) => {
  if (!skillMatches(worker.skills, job.skills_required)) {
    done();
    return;
  }

  const message = buildNotificationMessage(job, owner);
  db.run(
    `
      INSERT INTO notifications (worker_id, job_id, message, status)
      SELECT ?, ?, ?, 'pending'
      WHERE NOT EXISTS (
        SELECT 1 FROM notifications WHERE worker_id = ? AND job_id = ?
      )
    `,
    [worker.id, job.id, message, worker.id, job.id],
    done
  );
};

export const notifyMatchingWorkersForJob = (jobId) => {
  const sql = `
    SELECT j.*, o.full_name
    FROM jobs j
    JOIN users o ON j.owner_id = o.id
    WHERE j.id = ?
  `;

  db.get(sql, [jobId], (err, job) => {
    if (err || !job) return;

    const owner = { full_name: job.full_name };
    db.all("SELECT id, skills FROM users WHERE role = 'worker' AND is_verified = 1", [], (err, workers) => {
      if (err) {
        console.error('Notification trigger matching failed:', err.message);
        return;
      }

      workers.forEach(worker => createNotificationIfMissing(worker, job, owner));
    });
  });
};

export const createOwnerNotificationIfMissing = (ownerId, job, worker, done = () => {}) => {
  const message = buildOwnerAcceptanceMessage(job, worker);

  db.run(
    `
      INSERT INTO notifications (owner_id, job_id, message, status, recipient_role, type)
      SELECT ?, ?, ?, 'pending', 'owner', 'worker_accepted'
      WHERE NOT EXISTS (
        SELECT 1
        FROM notifications
        WHERE owner_id = ?
          AND job_id = ?
          AND type = 'worker_accepted'
      )
    `,
    [ownerId, job.id, message, ownerId, job.id],
    done
  );
};

export const notifyWorkerForOpenMatchingJobs = (workerId, done = () => {}) => {
  db.get("SELECT id, skills, is_verified FROM users WHERE id = ? AND role = 'worker'", [workerId], (err, worker) => {
    if (err || !worker || worker.is_verified !== 1) {
      done(err);
      return;
    }

    const sql = `
      SELECT j.*, o.full_name
      FROM jobs j
      JOIN users o ON j.owner_id = o.id
      WHERE j.status = 'open'
      ORDER BY j.created_at DESC
    `;

    db.all(sql, [], (err, jobs) => {
      if (err) {
        done(err);
        return;
      }

      const matchingJobs = jobs.filter(job => skillMatches(worker.skills, job.skills_required));
      if (matchingJobs.length === 0) {
        done();
        return;
      }

      let completed = 0;
      matchingJobs.forEach(job => {
        createNotificationIfMissing(worker, job, { full_name: job.full_name }, () => {
          completed += 1;
          if (completed === matchingJobs.length) done();
        });
      });
    });
  });
};
