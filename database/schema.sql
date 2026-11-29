-- ==========================================================
-- AetherCare Clinic Management System - 3NF Database Schema
-- Course: Intelligent Database Systems (BSES)
-- ==========================================================

CREATE TABLE Doctors (
    doctor_id VARCHAR(10) PRIMARY KEY,
    full_name VARCHAR(100) NOT NULL,
    department VARCHAR(50) NOT NULL,
    consultation_fee DECIMAL(10, 2) NOT NULL,
    availability_status VARCHAR(30) DEFAULT 'Available'
);

CREATE TABLE Patients (
    patient_id INT PRIMARY KEY AUTO_INCREMENT,
    full_name VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE,
    blood_group VARCHAR(5),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE Appointments (
    appointment_id INT PRIMARY KEY AUTO_INCREMENT,
    patient_name VARCHAR(100) NOT NULL,
    doctor_id VARCHAR(10) NOT NULL,
    slot_time VARCHAR(20) NOT NULL,
    status VARCHAR(30) DEFAULT 'Confirmed',
    prescription_notes TEXT,
    FOREIGN KEY (doctor_id) REFERENCES Doctors(doctor_id)
);

CREATE TABLE AI_Triage_Logs (
    log_id INT PRIMARY KEY AUTO_INCREMENT,
    symptom_query TEXT NOT NULL,
    matched_department VARCHAR(50),
    recommended_doctor_id VARCHAR(10),
    logged_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (recommended_doctor_id) REFERENCES Doctors(doctor_id)
);
