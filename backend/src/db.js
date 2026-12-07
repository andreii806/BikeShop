import mysql from "mysql2/promise";

// Pool-ul refolosește conexiuni, în loc să deschidă una la fiecare cerere.
// Datele de conectare vin din backend/.env; aplicația folosește utilizatorul
// dedicat creat de docker-compose, nu root.
export const pool = mysql.createPool({
    host: process.env.DB_HOST || "localhost",
    port: Number(process.env.DB_PORT) || 3306,
    user: process.env.DB_USER || "bikeshop",
    password: process.env.DB_PASSWORD || "",
    database: process.env.DB_NAME || "bikeshop",
    charset: "utf8mb4",
    waitForConnections: true,
    connectionLimit: 10,
});
