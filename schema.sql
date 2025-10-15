-- This schema is designed for a professional and secure exam seating arrangement application.
-- It uses static tables and foreign key constraints to ensure data integrity.

-- Create the database if it doesn't already exist.
CREATE DATABASE IF NOT EXISTS db;

-- Select the database to use for the subsequent commands.
USE db;

-- --------------------------------------------------------

--
-- Table structure for `admins`
-- Stores credentials for users who can manage the system.
-- Passwords should be hashed before being stored.
--
CREATE TABLE `admins` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `username` VARCHAR(255) NOT NULL UNIQUE,
  `password` VARCHAR(255) NOT NULL,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- --------------------------------------------------------

--
-- Table structure for `classes`
-- Stores information about each class or subject, including the total number of students.
--
CREATE TABLE `classes` (
  `class_id` INT AUTO_INCREMENT PRIMARY KEY,
  `class_name` VARCHAR(255) NOT NULL UNIQUE,
  `strength` INT NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- --------------------------------------------------------

--
-- Table structure for `rooms`
-- Stores details about the physical examination rooms.
--
CREATE TABLE `rooms` (
  `room_id` INT AUTO_INCREMENT PRIMARY KEY,
  `room_name` VARCHAR(255) NOT NULL UNIQUE,
  `rows` INT NOT NULL,
  `benches_per_row` INT NOT NULL,
  `capacity` INT NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- --------------------------------------------------------

--
-- Table structure for `room_class_assignment`
-- A mapping table to link which classes are assigned to which rooms.
-- This allows for a many-to-many relationship.
--
CREATE TABLE `room_class_assignment` (
  `assignment_id` INT AUTO_INCREMENT PRIMARY KEY,
  `room_id` INT NOT NULL,
  `class_id` INT NOT NULL,
  UNIQUE KEY `unique_assignment` (`room_id`, `class_id`),
  FOREIGN KEY (`room_id`) REFERENCES `rooms`(`room_id`) ON DELETE CASCADE,
  FOREIGN KEY (`class_id`) REFERENCES `classes`(`class_id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- --------------------------------------------------------

--
-- Table structure for `seating_arrangements`
-- Stores the final generated seating plan for each room.
-- This table is typically cleared and repopulated each time a new arrangement is generated.
--
CREATE TABLE `seating_arrangements` (
  `arrangement_id` INT AUTO_INCREMENT PRIMARY KEY,
  `room_id` INT NOT NULL,
  `seat_number` INT NOT NULL,
  `class_name` VARCHAR(255) NOT NULL,
  `roll_number` INT NOT NULL,
  FOREIGN KEY (`room_id`) REFERENCES `rooms`(`room_id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

