const fs = require("fs");
const path = require("path");
const bcrypt = require("bcryptjs");

const dbPath = path.join(process.cwd(), "data", "db.json");

const hash = (plain) => bcrypt.hashSync(plain, 8);

const data = {
  users: [
    { id: "u-admin", email: "admin@chumcred.com", role: "admin", passwordHash: hash("admin123") },
    { id: "u-user",  email: "user@chumcred.com",  role: "user",  passwordHash: hash("password123") }
  ],
  courses: [
    { id: "c-1", title: "AI for Business Basics", summary: "Foundations, prompts, workflows" },
    { id: "c-2", title: "Finance Analytics 101", summary: "Dashboards, metrics, reporting" },
    { id: "c-3", title: "Product Strategy Mini-MBA", summary: "Customer discovery, OODA, metrics" }
  ],
  completions: []
};

fs.mkdirSync(path.dirname(dbPath), { recursive: true });
fs.writeFileSync(dbPath, JSON.stringify(data, null, 2), "utf-8");
console.log("✅ Seeded data/db.json with admin + user accounts");
