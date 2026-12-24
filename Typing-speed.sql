CREATE DATABASE typing_speed_db;

USE typing_speed_db;

CREATE TABLE users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(100) NOT NULL,
    email VARCHAR(100)
);

CREATE TABLE typing_results (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT,
    wpm DECIMAL(5,2),
    accuracy DECIMAL(5,2),
    errors INT,
    time_taken INT,
    test_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id)
);