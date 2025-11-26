-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1:3306
-- Generation Time: Nov 21, 2025 at 08:27 AM
-- Server version: 9.1.0
-- PHP Version: 8.3.14

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `civil_registry`
--

-- --------------------------------------------------------

--
-- Table structure for table `appointments`
--

DROP TABLE IF EXISTS `appointments`;
CREATE TABLE IF NOT EXISTS `appointments` (
  `id` varchar(50) NOT NULL,
  `user_id` varchar(50) NOT NULL,
  `citizenName` varchar(100) NOT NULL,
  `contactNumber` varchar(20) NOT NULL,
  `address` text,
  `serviceType` varchar(100) NOT NULL,
  `date` date NOT NULL,
  `timeSlot` varchar(20) NOT NULL,
  `purpose` text,
  `department` varchar(100) DEFAULT NULL,
  `status` varchar(20) DEFAULT 'pending',
  `createdAt` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `updatedAt` timestamp NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`)
) ENGINE=MyISAM DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `appointments`
--

INSERT INTO `appointments` (`id`, `user_id`, `citizenName`, `contactNumber`, `address`, `serviceType`, `date`, `timeSlot`, `purpose`, `department`, `status`, `createdAt`, `updatedAt`) VALUES
('APT1763659604900hqjl', '1223', 'vince cruz', '41093043854', 'CALAPAN', 'Community Tax Certificate (Cedula)', '2025-12-11', '11:00 AM', 'vvgv', 'Treasurer\'s Office', 'pending', '2025-11-20 17:26:44', '2025-11-20 17:26:44'),
('APT1763659655426o4bc', 'dsada', 'RickVincent', '09942141243', 'macatoc', 'Community Tax Certificate (Cedula)', '2025-11-27', '01:00 PM', 'ffftf', 'Treasurer\'s Office', 'approved', '2025-11-20 17:27:35', '2025-11-20 18:08:59'),
('APT1763659719304hd2c', '123', 'vince cruz', '41093043854', 'CALAPAN', 'Building Permit', '2025-11-22', '01:00 PM', '13345', 'Engineering Office', 'completed', '2025-11-20 17:28:39', '2025-11-20 17:45:20'),
('APT1763665419321r4je', '33112', 'Kaye Marquez', '09421124322', 'CALAPAN', 'Barangay Clearance', '2025-11-23', '11:00 AM', 'vidsjda', 'Barangay Affairs', 'pending', '2025-11-20 19:03:39', '2025-11-20 19:03:39'),
('APT1763665510095179u', '3312', 'Kaye Marquez', '09421124322', 'macatoc', 'Community Tax Certificate (Cedula)', '2025-11-23', '11:00 AM', '2121', 'Treasurer\'s Office', 'pending', '2025-11-20 19:05:10', '2025-11-20 19:05:10'),
('APT1763684308636ckpe', '123', 'Kaye Marquez', '09421124322', 'macatoc', 'NBI Clearance', '2025-11-23', '01:00 PM', 'dksakda', 'NBI Office', 'completed', '2025-11-21 00:18:28', '2025-11-21 00:19:59'),
('APT176370760401165nb', 'USER_mi8hywwl_ZDQTU', 'Joshmar Asi', '09815607002', 'ilaya', 'Marriage License', '2025-11-24', '11:00 AM', 'wala lang', 'Civil Registry', 'rejected', '2025-11-21 06:46:44', '2025-11-21 06:50:57'),
('APT1763707657971oni1', '1234', 'Joshmar Asi', '09815607002', 'ilaya', 'Community Tax Certificate (Cedula)', '2025-11-26', '02:00 PM', 'testingggg ho', 'Treasurer\'s Office', 'completed', '2025-11-21 06:47:37', '2025-11-21 06:50:39');

-- --------------------------------------------------------

--
-- Table structure for table `appointment_history`
--

DROP TABLE IF EXISTS `appointment_history`;
CREATE TABLE IF NOT EXISTS `appointment_history` (
  `id` int NOT NULL AUTO_INCREMENT,
  `appointment_id` int NOT NULL,
  `user_id` int DEFAULT NULL,
  `action` varchar(50) NOT NULL,
  `old_status` varchar(20) DEFAULT NULL,
  `new_status` varchar(20) DEFAULT NULL,
  `changes` text,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `appointment_id` (`appointment_id`),
  KEY `user_id` (`user_id`)
) ENGINE=MyISAM DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Table structure for table `appointment_notifications`
--

DROP TABLE IF EXISTS `appointment_notifications`;
CREATE TABLE IF NOT EXISTS `appointment_notifications` (
  `id` int NOT NULL AUTO_INCREMENT,
  `appointment_id` int NOT NULL,
  `notification_type` enum('email','sms') DEFAULT 'email',
  `recipient` varchar(255) NOT NULL,
  `subject` varchar(255) DEFAULT NULL,
  `message` text,
  `status` enum('pending','sent','failed') DEFAULT 'pending',
  `sent_at` timestamp NULL DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `appointment_id` (`appointment_id`)
) ENGINE=MyISAM DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Table structure for table `appointment_types`
--

DROP TABLE IF EXISTS `appointment_types`;
CREATE TABLE IF NOT EXISTS `appointment_types` (
  `id` int NOT NULL AUTO_INCREMENT,
  `name` varchar(255) NOT NULL,
  `description` text NOT NULL,
  `duration` int NOT NULL COMMENT 'Duration in minutes',
  `is_active` tinyint(1) NOT NULL DEFAULT '1',
  `created_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=8 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `appointment_types`
--

INSERT INTO `appointment_types` (`id`, `name`, `description`, `duration`, `is_active`, `created_at`) VALUES
(1, 'Document Request', 'Request for civil documents (birth certificate, marriage, etc.)', 30, 1, '2025-11-19 09:09:11'),
(2, 'Consultation', 'General consultation with civil office staff', 45, 1, '2025-11-19 09:09:11'),
(3, 'Business Permit', 'Business permit application and renewal', 60, 1, '2025-11-19 09:09:11'),
(4, 'Building Permit', 'Building permit application and consultation', 60, 1, '2025-11-19 09:09:11'),
(5, 'Civil Registration', 'Civil registration services', 45, 1, '2025-11-19 09:09:11'),
(6, 'Complaint', 'Filing of complaints or concerns', 45, 1, '2025-11-19 09:09:11'),
(7, 'Other Services', 'Other civil services', 30, 1, '2025-11-19 09:09:11');

-- --------------------------------------------------------

--
-- Table structure for table `users`
--

DROP TABLE IF EXISTS `users`;
CREATE TABLE IF NOT EXISTS `users` (
  `id` int NOT NULL AUTO_INCREMENT,
  `fullname` varchar(255) NOT NULL,
  `email` varchar(255) NOT NULL,
  `password` varchar(255) NOT NULL,
  `created_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `role` enum('admin','citizen') NOT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `email` (`email`)
) ENGINE=InnoDB AUTO_INCREMENT=9 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `users`
--

INSERT INTO `users` (`id`, `fullname`, `email`, `password`, `created_at`, `role`) VALUES
(1, 'Admin User', 'admin@civilink.gov', '$2a$10$hashedpassword', '2025-11-19 12:48:07', 'admin'),
(2, 'rick vincent', 'marvindaniel16@gmail.com', '$2b$10$sea4GrS7cRqg1myyh/5h.F1O4Yw54ohT7Yqbq3phd9', '2025-11-19 14:27:46', 'citizen'),
(3, 'rickcvivie', 'rickcruz139@gmail.com', '$2b$10$07YAk7azEiFnPYN3hqNeCY.5fOy3zz1LM6kSQp1DjI9', '2025-11-19 14:37:22', 'admin'),
(4, 'vincent', 'rickcruz754@gmail.com', '$2b$10$HIbBplABnOp7k8OLlZDqURRb7D3Cu6BSC1JvbRBA...', '2025-11-19 15:39:34', 'admin'),
(5, 'josh', 'joshmarasi31@gmail.com', '$2b$10$DFJGEQCsOtrZ5aHm64wNL.G8bQkSU9ufDq5a20U8mHhEHrLUOmym6', '2025-11-21 01:35:07', 'citizen'),
(6, 'vince', 'rickvincent@gmail.com', '$2b$10$3HNcqld1PZFQQQgBvcfuYe9PL4SuiXMMSEilLqhzPHIZxuRCa3O7e', '2025-11-21 01:36:30', 'admin'),
(7, 'tirins', 'terence@gmail.com', '$2b$10$cIBCPIdSXr858RZdzEBLROmbvhbZN5V1G4B/hiQCt3UD6xwiorzy.', '2025-11-21 06:45:51', 'citizen'),
(8, 'Asi Josh', 'josh@gmail.com', '$2b$10$H0zv3NMlCk1Xhx3JsCnfC.Gl0no3lkQZavEUUZ1Z03D69gmCFWRNO', '2025-11-21 06:52:48', 'admin');
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
