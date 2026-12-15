-- Base de datos del parcial: registro de estudiantes
-- Ejecutar en phpMyAdmin (pestaña SQL o Importar) o con:
--   mysql -u root < parcial_estudiantes.sql
-- Atencion: borra y vuelve a crear las tablas.

CREATE DATABASE IF NOT EXISTS parcial_estudiantes
  CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci;
USE parcial_estudiantes;

DROP TABLE IF EXISTS estudiantes;
DROP TABLE IF EXISTS usuarios;

CREATE TABLE usuarios (
  id       BIGINT       NOT NULL AUTO_INCREMENT,
  username VARCHAR(255) NOT NULL,
  password VARCHAR(255) NOT NULL,
  PRIMARY KEY (id),
  UNIQUE KEY uk_usuarios_username (username)
) ENGINE=InnoDB;

CREATE TABLE estudiantes (
  id                  BIGINT       NOT NULL AUTO_INCREMENT,
  codigo              VARCHAR(255) NOT NULL,
  dni                 VARCHAR(8)   NOT NULL,
  nombres             VARCHAR(255) NOT NULL,
  apellidos           VARCHAR(255) NOT NULL,
  correo_electronico  VARCHAR(255) NOT NULL,
  carrera_profesional VARCHAR(255) NOT NULL,
  PRIMARY KEY (id),
  UNIQUE KEY uk_estudiantes_codigo (codigo),
  UNIQUE KEY uk_estudiantes_dni (dni)
) ENGINE=InnoDB;

-- Usuario de acceso: admin / admin123 (contraseña cifrada con BCrypt)
INSERT INTO usuarios (username, password) VALUES
  ('admin', '$2a$10$Gqf0/y4d1OC3u4Rz6SNphuMlu1vWY3DuKmtWOj.Wg6oerhDkh91gG');

-- Seeders: 5 estudiantes
INSERT INTO estudiantes (codigo, dni, nombres, apellidos, correo_electronico, carrera_profesional) VALUES
  ('2021100314', '71234568', 'Lucia Fernanda', 'Quispe Huaman',  'lquispe@uni.edu.pe',  'Ingenieria de Sistemas'),
  ('2020200587', '70456123', 'Diego Alonso',   'Rojas Salazar',  'drojas@uni.edu.pe',   'Derecho'),
  ('2022100842', '72981034', 'Camila',         'Torres Mendoza', 'ctorres@uni.edu.pe',  'Medicina Humana'),
  ('2019300125', '46712390', 'Jose Luis',      'Ccahuana Rivas', 'jccahuana@uni.edu.pe','Contabilidad'),
  ('2023100456', '74563218', 'Valeria',        'Huaman Poma',    'vhuaman@uni.edu.pe',  'Arquitectura');
