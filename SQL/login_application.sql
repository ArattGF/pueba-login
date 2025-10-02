-- Crea y usa la base de datos
CREATE DATABASE login_application;
USE login_application;

-- Agrega la tabla
CREATE TABLE users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(50) UNIQUE NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Usuario de prueba
INSERT INTO `login_application`.`users` (`username`, `email`, `password`) VALUES ('admin', 'admin@mail.com', '123456');
