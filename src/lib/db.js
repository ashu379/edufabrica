import mysql from "mysql2/promise";

const g = globalThis;
export const pool =
  g._blogPool ||
  (g._blogPool = mysql.createPool({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    port: Number(process.env.DB_PORT || 3306),
    connectionLimit: 5,
    charset: "utf8mb4",
    dateStrings: true,
  }));
