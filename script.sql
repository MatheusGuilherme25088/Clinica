DROP DATABASE IF EXISTS clinica;
CREATE DATABASE clinica;
USE clinica;

CREATE TABLE clientes(
    id INTEGER AUTO_INCREMENT PRIMARY KEY,
    nome VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL UNIQUE,
    senha VARCHAR(100) NOT NULL,
    cargo ENUM('admin', 'atendente', 'medico') NOT NULL
);

CREATE TABLE pacientes (
    id INTEGER AUTO_INCREMENT PRIMARY KEY,
    nome VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL UNIQUE,
    telefone VARCHAR(20) NOT NULL,
    cpf VARCHAR(14) NOT NULL UNIQUE,
    endereco VARCHAR(100)
);

CREATE TABLE medicos (
    id INTEGER AUTO_INCREMENT PRIMARY KEY,
    nome VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL UNIQUE,
    telefone VARCHAR(20),
    cpf VARCHAR(14) NOT NULL UNIQUE,
    endereco VARCHAR(100),
    especialidade VARCHAR(50) NOT NULL,
    senha VARCHAR(100)
);

CREATE TABLE consultas (
    id INT AUTO_INCREMENT PRIMARY KEY,
    id_paciente INT NOT NULL,
    id_medico INT NOT NULL,
    data DATE NOT NULL,
    hora TIME NOT NULL,
    status ENUM('agendada', 'em andamento', 'finalizada') NOT NULL,
    FOREIGN KEY (id_paciente) REFERENCES pacientes(id) ON DELETE CASCADE,
    FOREIGN KEY (id_medico) REFERENCES medicos(id) ON DELETE CASCADE,
    UNIQUE KEY unique_consulta (id_paciente, id_medico, data)
);

INSERT INTO clientes (nome, email, senha, cargo) VALUES
('Admin Principal', 'admin@clinicavida.com', '123456', 'admin'),
('Atendente João', 'atendente@clinicavida.com', '123456', 'atendente'),
('Dra. Camila', 'camila@clinicavida.com', '123456', 'medico'),
('Dr. Rodrigo', 'rodrigo@clinicavida.com', '123456', 'medico'),
('Dr. Bruno', 'bruno@clinicavida.com', '123456', 'medico');

INSERT INTO pacientes (nome, email, telefone, cpf, endereco) VALUES
('Ana Costa', 'ana.costa@email.com', '(11) 99999-1234', '123.456.789-00', 'Rua A, 123'),
('Jose Silva', 'jose.silva@email.com', '(11) 98888-5678', '234.567.890-11', 'Rua B, 456'),
('Maria Lima', 'maria.lima@email.com', '(11) 97777-4321', '345.678.901-22', 'Rua C, 789'),
('Carlos Pereira', 'carlos.pereira@email.com', '(11) 96666-1111', '456.789.012-33', 'Rua D, 101'),
('Julia Souza', 'julia.souza@email.com', '(11) 95555-8888', '567.890.123-44', 'Rua E, 202');

INSERT INTO medicos (nome, email, telefone, cpf, endereco, especialidade, senha) VALUES
('Dra. Camila', 'camila@clinicavida.com', '(11) 94444-1111', '111.222.333-44', 'Av. Medical, 100', 'Cardiologia', '123456'),
('Dr. Rodrigo', 'rodrigo@clinicavida.com', '(11) 93333-2222', '222.333.444-55', 'Av. Medical, 200', 'Clinico Geral', '123456'),
('Dr. Bruno', 'bruno@clinicavida.com', '(11) 92222-3333', '333.444.555-66', 'Av. Medical, 300', 'Ortopedia', '123456');

INSERT INTO consultas (id_paciente, id_medico, data, hora, status) VALUES
(1, 1, '2024-09-25', '14:00:00', 'agendada'),
(2, 2, '2024-09-26', '09:30:00', 'finalizada'),
(3, 1, '2024-09-27', '10:15:00', 'em andamento'),
(4, 2, '2024-09-28', '15:00:00', 'agendada'),
(5, 3, '2024-09-29', '13:45:00', 'agendada');