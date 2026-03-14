import pkg from "pg";
const { Pool } = pkg;

export const pool = new Pool({
  user: "postgres",
  host: "localhost",
  database: "restaurant_db",
  password: "your_password",
  port: 5432,
});
