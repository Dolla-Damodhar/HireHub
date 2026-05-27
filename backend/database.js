import sqlite3 from 'sqlite3';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const dbPath = path.resolve(__dirname, 'hirehub.db');

const db = new sqlite3.Database(dbPath, (err) => {
  if (err) {
    console.error('Error connecting to SQLite database:', err.message);
  } else {
    console.log('Connected to the SQLite database at:', dbPath);
    initializeTables();
  }
});

function initializeTables() {
  db.serialize(() => {
    // Create Users Table
    db.run(`
      CREATE TABLE IF NOT EXISTS users (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        role TEXT NOT NULL,          -- 'owner', 'worker', 'admin'
        full_name TEXT NOT NULL,
        email TEXT,                  -- Optional for workers
        phone_number TEXT UNIQUE NOT NULL,
        password TEXT NOT NULL,
        work_type TEXT,              -- e.g. 'Property Developer', 'Factory Owner', 'Shop Owner' (Owner field)
        skills TEXT,                 -- Comma-separated (Worker field)
        location TEXT,               -- Preferred Location (Worker field)
        gender TEXT,                 -- 'Male', 'Female' (Worker field)
        additional_notes TEXT,       -- Additional notes (Owner field)
        people_needed INTEGER,       -- Number of people needed (Owner field)
        is_verified INTEGER DEFAULT 0, -- 0 = pending, 1 = verified
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
      )
    `);

    // Create Jobs Table
    db.run(`
      CREATE TABLE IF NOT EXISTS jobs (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        owner_id INTEGER,
        title TEXT NOT NULL,
        work_type TEXT NOT NULL,
        skills_required TEXT NOT NULL,
        people_needed INTEGER NOT NULL,
        location TEXT NOT NULL,
        budget INTEGER NOT NULL,
        additional_notes TEXT,
        status TEXT DEFAULT 'open',   -- 'open', 'assigned', 'in_progress', 'completed', 'paid'
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY(owner_id) REFERENCES users(id) ON DELETE CASCADE
      )
    `);

    // Create Job Assignments Table
    db.run(`
      CREATE TABLE IF NOT EXISTS job_assignments (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        job_id INTEGER,
        worker_id INTEGER,
        status TEXT DEFAULT 'accepted', -- 'accepted', 'arrived', 'in_progress', 'completed', 'paid'
        assigned_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY(job_id) REFERENCES jobs(id) ON DELETE CASCADE,
        FOREIGN KEY(worker_id) REFERENCES users(id) ON DELETE CASCADE
      )
    `);

    // Create Notifications Table
    db.run(`
      CREATE TABLE IF NOT EXISTS notifications (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        worker_id INTEGER,
        job_id INTEGER,
        message TEXT NOT NULL,
        is_read INTEGER DEFAULT 0,
        status TEXT DEFAULT 'pending',
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY(worker_id) REFERENCES users(id) ON DELETE CASCADE,
        FOREIGN KEY(job_id) REFERENCES jobs(id) ON DELETE CASCADE
      )
    `);

    db.run("ALTER TABLE notifications ADD COLUMN status TEXT DEFAULT 'pending'", (err) => {
      if (err && !err.message.includes('duplicate column name')) {
        console.error('Error adding notification status column:', err.message);
      }
    });

    db.run("ALTER TABLE notifications ADD COLUMN owner_id INTEGER", (err) => {
      if (err && !err.message.includes('duplicate column name')) {
        console.error('Error adding notification owner_id column:', err.message);
      }
    });

    db.run("ALTER TABLE notifications ADD COLUMN recipient_role TEXT DEFAULT 'worker'", (err) => {
      if (err && !err.message.includes('duplicate column name')) {
        console.error('Error adding notification recipient_role column:', err.message);
      }
    });

    db.run("ALTER TABLE notifications ADD COLUMN type TEXT DEFAULT 'job_match'", (err) => {
      if (err && !err.message.includes('duplicate column name')) {
        console.error('Error adding notification type column:', err.message);
      }
    });

    seedData();
  });
}

function seedData() {
  // Check if we already have users
  db.get("SELECT COUNT(*) as count FROM users", (err, row) => {
    if (err) {
      console.error("Error checking users count:", err.message);
      return;
    }

    if (row.count === 0) {
      console.log("Seeding mock data into database...");

      // 1. Seed Admin
      db.run(`
        INSERT INTO users (role, full_name, email, phone_number, password, is_verified)
        VALUES ('admin', 'Admin', 'admin@hirehub.com', 'admin', 'admin123', 1)
      `);

      // 2. Seed Mock Owners (Unverified, matching image 4)
      const mockOwners = [
        {
          name: 'Mohit Gupta',
          email: 'mohith.gupta@email.com',
          phone: '+91 98765 12345',
          password: 'password123',
          workType: 'Property Developer',
          notes: 'Looking for builders and electricians for upcoming villa project.'
        },
        {
          name: 'Ravi Kumar',
          email: 'ravi.kumar@email.com',
          phone: '+91 98765 23456',
          password: 'password123',
          workType: 'Factory Owner',
          notes: 'Regular repair and mechanical maintenance needed.'
        },
        {
          name: 'Priya Sharma',
          email: 'priya.sharma@email.com',
          phone: '+91 98765 34567',
          password: 'password123',
          workType: 'Shop Owner',
          notes: 'Require carpenters for shop cabinet renovation.'
        }
      ];

      mockOwners.forEach(owner => {
        db.run(`
          INSERT INTO users (role, full_name, email, phone_number, password, work_type, additional_notes, is_verified)
          VALUES ('owner', ?, ?, ?, ?, ?, ?, 0)
        `, [owner.name, owner.email, owner.phone, owner.password, owner.workType, owner.notes]);
      });

      // 3. Seed Mock Workers (Unverified)
      const mockWorkers = [
        { name: 'Suresh Kumar', phone: '+91 98765 43210', password: 'password123', skills: 'Electrician', location: 'Delhi', gender: 'Male' },
        { name: 'Ramesh Singh', phone: '+91 98765 54321', password: 'password123', skills: 'Carpenter', location: 'Bangalore', gender: 'Male' },
        { name: 'Kavita Rao', phone: '+91 98765 65432', password: 'password123', skills: 'Cleaning', location: 'Hyderabad', gender: 'Female' },
        { name: 'Amit Patel', phone: '+91 98765 76543', password: 'password123', skills: 'Painter', location: 'Pune', gender: 'Male' },
        { name: 'Sunita Das', phone: '+91 98765 87654', password: 'password123', skills: 'Cook', location: 'Kolkata', gender: 'Female' }
      ];

      mockWorkers.forEach(worker => {
        db.run(`
          INSERT INTO users (role, full_name, email, phone_number, password, skills, location, gender, is_verified)
          VALUES ('worker', ?, ?, ?, ?, ?, ?, ?, 0)
        `, [worker.name, worker.name.toLowerCase().replace(' ', '.') + '@email.com', worker.phone, worker.password, worker.skills, worker.location, worker.gender]);
      });

      // 4. Seed Pre-verified Worker "Ashok Patel" (from the screenshot)
      db.run(`
        INSERT INTO users (role, full_name, email, phone_number, password, skills, location, gender, is_verified)
        VALUES ('worker', 'Ashok Patel', 'ashok.patel@email.com', '+91 98765 67890', 'password123', 'Plumber', 'Mumbai', 'Male', 1)
      `, function(err) {
        if (err) return;
        const ashokId = this.lastID;

        // Seed a pre-verified owner who has completed a job with Ashok Patel
        db.run(`
          INSERT INTO users (role, full_name, email, phone_number, password, work_type, is_verified)
          VALUES ('owner', 'Rajesh Mehta', 'rajesh.mehta@email.com', '+91 98765 11111', 'password123', 'Home Owner', 1)
        `, function(err) {
          if (err) return;
          const ownerId = this.lastID;

          // Seed a completed and paid job for Ashok Patel (2000 Paid)
          db.run(`
            INSERT INTO jobs (owner_id, title, work_type, skills_required, people_needed, location, budget, status)
            VALUES (?, 'Urgent Pipe Renovation', 'Home Repair', 'Plumber', 1, 'Mumbai', 2000, 'paid')
          `, [ownerId], function(err) {
            if (err) return;
            const jobId = this.lastID;

            // Seed the job assignment
            db.run(`
              INSERT INTO job_assignments (job_id, worker_id, status)
              VALUES (?, ?, 'paid')
            `, [jobId, ashokId]);
          });
        });
      });

      console.log("Mock data seeded successfully.");
    } else {
      console.log("Database already initialized and seeded.");
    }
  });
}

export default db;
