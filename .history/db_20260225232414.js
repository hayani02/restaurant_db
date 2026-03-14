import pkg from "pg";
const { Pool } = pkg;

export const pool = new Pool({
  user: "postgres",
  password: "your_db_password",
  host: "localhost",
  port: 5432,
  database: "restaurant_db",
});
