const mysql = require("mysql2");

// Create connection
const conn = mysql.createConnection({
  host: "localhost",
  user: "root",         // change if your MySQL user is different
  password: "Siri@6116", // put your MySQL password
  database: "employeeDB"
});

conn.connect(err => {
  if (err) throw err;
  console.log("✅ MySQL connected!");
});

// 1. Insert Employee
conn.query("INSERT INTO employees (name, email, department) VALUES (?,?,?)",
["Swathi", "swathi@mail.com", "IT"], (err, res) => {
  if (err) throw err;
  console.log("Inserted employee with ID:", res.insertId);
});

// 2. Fetch All Employees
conn.query("SELECT * FROM employees", (err, res) => {
  if (err) throw err;
  console.log("Employees:", res);
});

// 3. Update Employee
conn.query("UPDATE employees SET department=? WHERE name=?",
["HR", "Swathi"], (err, res) => {
  if (err) throw err;
  console.log("Updated rows:", res.affectedRows);
});

// 4. Delete Employee
conn.query("DELETE FROM employees WHERE name=?",
["Swathi"], (err, res) => {
  if (err) throw err;
  console.log("Deleted rows:", res.affectedRows);
});

// Close connection
conn.end();
