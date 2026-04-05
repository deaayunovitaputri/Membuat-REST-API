CREATE DATABASE express_postgres_api;

-- Jalankan perintah berikut setelah masuk ke database express_postgres_api

CREATE TABLE IF NOT EXISTS users (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    age INT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Data awal
INSERT INTO users (name, email, age) VALUES
('Dhea', 'Dhea@example.com', 21),
('Budi', 'budi@example.com', 22),
('Clara', 'Clara@example.com', 20);