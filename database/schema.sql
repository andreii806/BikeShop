-- Schema BikeShop, Etapele 10–11
-- Rulează automat la prima pornire a containerului de MariaDB
-- (montat în /docker-entrypoint-initdb.d prin docker-compose.yml)

-- Fără această linie, diacriticele se pot salva greșit
SET NAMES utf8mb4;

CREATE DATABASE IF NOT EXISTS bikeshop
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;
USE bikeshop;

DROP TABLE IF EXISTS piese;
DROP TABLE IF EXISTS categorii;
DROP TABLE IF EXISTS users;

-- Utilizatorii; parola se salvează doar ca hash bcrypt (Etapa 11)
CREATE TABLE users (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  nume VARCHAR(100) NOT NULL,
  email VARCHAR(255) NOT NULL UNIQUE,
  parola_hash VARCHAR(255) NOT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- Categoriile: tipul de bicicletă pentru care e piesa
CREATE TABLE categorii (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  nume VARCHAR(50) NOT NULL UNIQUE
);

-- Piesele din magazin
CREATE TABLE piese (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  user_id INT UNSIGNED NOT NULL,
  categorie_id INT UNSIGNED NULL,
  titlu VARCHAR(100) NOT NULL,
  gata BOOLEAN NOT NULL DEFAULT FALSE,              -- TRUE = indisponibilă
  eticheta ENUM('transmisie', 'franare', 'suspensie') NOT NULL DEFAULT 'transmisie',
  marca VARCHAR(50) NOT NULL DEFAULT '',
  pret DECIMAL(10, 2) NOT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT chk_piese_pret CHECK (pret > 0 AND pret <= 100000),
  CONSTRAINT fk_piese_user
    FOREIGN KEY (user_id) REFERENCES users (id) ON DELETE CASCADE,
  CONSTRAINT fk_piese_categorie
    FOREIGN KEY (categorie_id) REFERENCES categorii (id) ON DELETE SET NULL,
  INDEX idx_piese_user (user_id)
);

-- Date inițiale
INSERT INTO categorii (nume) VALUES
  ('Downhill'), ('Enduro'), ('BMX'), ('Road'), ('Electric');

-- Utilizatori demo, parola pentru amândoi: parola123 (hash bcrypt, cost 10)
INSERT INTO users (id, nume, email, parola_hash) VALUES
  (1, 'Ana Demo', 'ana@bikeshop.local',
   '$2b$10$.v/YTWYOhQR7KxF5AFI3BeIdP6RsVRcJxpLeTCkJ3uuW619xxL3BO'),
  (2, 'Bogdan Demo', 'bogdan@bikeshop.local',
   '$2b$10$.v/YTWYOhQR7KxF5AFI3BeIdP6RsVRcJxpLeTCkJ3uuW619xxL3BO');

-- Piese diferite pentru fiecare utilizator, ca separarea datelor să se vadă.
-- Piesele Anei: primele trei sunt piesele de test din README, aceleași în toate etapele.
-- Id-ul categoriei: 1 Downhill, 2 Enduro, 3 BMX, 4 Road, 5 Electric
INSERT INTO piese (user_id, categorie_id, titlu, gata, eticheta, marca, pret) VALUES
  (1, 2, 'Pinioane Shimano 11-42t', FALSE, 'transmisie', 'Shimano', 289),
  (1, 1, 'Set plăcuțe frână hidraulică', TRUE, 'franare', 'SRAM', 95),
  (1, 2, 'Furcă aer 100mm', FALSE, 'suspensie', 'RockShox', 1899),
  (1, 3, 'Lanț BMX 1/2 x 1/8', FALSE, 'transmisie', 'KMC', 79),
  (1, 1, 'Disc frână 203mm downhill', TRUE, 'franare', 'Shimano', 249),
  (1, NULL, 'Cablu schimbător universal', FALSE, 'transmisie', '', 35),
  (2, 1, 'Amortizor spate coil 250mm', FALSE, 'suspensie', 'RockShox', 1450),
  (2, 1, 'Etrier frână 4 pistoane', TRUE, 'franare', 'SRAM', 549);
