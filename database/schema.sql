CREATE DATABASE IF NOT EXISTS fornecedor360;
USE fornecedor360;

DROP TABLE IF EXISTS evaluations;
DROP TABLE IF EXISTS documents;
DROP TABLE IF EXISTS suppliers;

CREATE TABLE suppliers (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(160) NOT NULL,
  cnpj VARCHAR(20) NOT NULL,
  category VARCHAR(100) NOT NULL,
  city VARCHAR(100) NOT NULL,
  state VARCHAR(2) NOT NULL,
  contact_name VARCHAR(120),
  email VARCHAR(160),
  phone VARCHAR(30),
  status ENUM('em_analise', 'aprovado', 'ativo', 'bloqueado', 'inativo') DEFAULT 'em_analise',
  criticality ENUM('eventual', 'operacional', 'estrategico', 'critico') DEFAULT 'operacional',
  average_delivery_days INT DEFAULT 7,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

CREATE TABLE documents (
  id INT AUTO_INCREMENT PRIMARY KEY,
  supplier_id INT NOT NULL,
  name VARCHAR(140) NOT NULL,
  expiration_date DATE NOT NULL,
  status ENUM('pendente', 'valido', 'vencido') DEFAULT 'valido',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (supplier_id) REFERENCES suppliers(id) ON DELETE CASCADE
);

CREATE TABLE evaluations (
  id INT AUTO_INCREMENT PRIMARY KEY,
  supplier_id INT NOT NULL,
  punctuality INT NOT NULL,
  quality INT NOT NULL,
  price_score INT NOT NULL,
  service_score INT NOT NULL,
  documentation_score INT NOT NULL,
  capacity_score INT NOT NULL,
  delay_count INT DEFAULT 0,
  complaint_count INT DEFAULT 0,
  notes TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (supplier_id) REFERENCES suppliers(id) ON DELETE CASCADE
);
