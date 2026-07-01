-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Generation Time: Apr 26, 2026 at 07:33 AM
-- Server version: 10.4.32-MariaDB
-- PHP Version: 8.2.12

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `quran_app`
--

-- --------------------------------------------------------

--
-- Table structure for table `attendance`
--

CREATE TABLE `attendance` (
  `id` int(11) NOT NULL,
  `student_id` int(11) DEFAULT NULL,
  `teacher_id` int(11) DEFAULT NULL,
  `date` date DEFAULT NULL,
  `status` enum('present','absent') DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `attendance`
--

INSERT INTO `attendance` (`id`, `student_id`, `teacher_id`, `date`, `status`, `created_at`) VALUES
(1, 23, 22, '2026-04-09', 'present', '2026-04-09 02:56:06'),
(2, 26, 22, '2026-04-09', 'present', '2026-04-09 02:56:09'),
(3, 30, 22, '2026-04-09', 'present', '2026-04-09 02:56:10'),
(4, 32, 22, '2026-04-09', 'absent', '2026-04-09 02:56:16'),
(5, 28, 17, '2026-04-10', 'present', '2026-04-10 07:41:30'),
(6, 31, 17, '2026-04-10', 'present', '2026-04-10 07:41:32'),
(7, 35, 17, '2026-04-10', 'present', '2026-04-10 13:54:41'),
(8, 23, 22, '2026-04-10', 'absent', '2026-04-10 16:51:12'),
(9, 26, 22, '2026-04-10', 'present', '2026-04-10 16:51:14'),
(10, 30, 22, '2026-04-10', 'present', '2026-04-10 16:51:15'),
(11, 32, 22, '2026-04-10', 'present', '2026-04-10 16:51:16'),
(12, 28, 17, '2026-04-11', 'present', '2026-04-11 04:47:13'),
(13, 31, 17, '2026-04-11', 'present', '2026-04-11 04:47:14'),
(14, 35, 17, '2026-04-11', 'present', '2026-04-11 04:47:15'),
(15, 40, 22, '2026-04-11', 'present', '2026-04-11 04:59:03'),
(16, 23, 22, '2026-04-13', 'present', '2026-04-13 06:43:55'),
(17, 26, 22, '2026-04-13', 'present', '2026-04-13 06:43:56'),
(18, 30, 22, '2026-04-13', 'present', '2026-04-13 06:43:58'),
(19, 32, 22, '2026-04-13', 'present', '2026-04-13 07:56:12'),
(20, 40, 22, '2026-04-13', 'present', '2026-04-13 08:51:18'),
(21, 40, 22, '2026-04-16', 'present', '2026-04-16 05:13:37');

-- --------------------------------------------------------

--
-- Table structure for table `courses`
--

CREATE TABLE `courses` (
  `id` int(11) NOT NULL,
  `title` varchar(255) DEFAULT NULL,
  `level` varchar(100) DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `courses`
--

INSERT INTO `courses` (`id`, `title`, `level`, `created_at`) VALUES
(1, 'Quran Recitation (Tilawah)', 'Beginner – Advanced', '2026-04-01 15:03:37'),
(2, 'Hifz (Memorization)', 'All Levels', '2026-04-01 15:03:37'),
(3, 'Tajweed Mastery', 'Intermediate', '2026-04-01 15:03:37'),
(4, 'Arabic Language', 'Beginner – Intermediate', '2026-04-01 15:03:37'),
(5, 'Tafseer Studies', 'Intermediate – Advanced', '2026-04-01 15:03:37'),
(6, 'Islamic Studies for Kids', 'Children (5-12)', '2026-04-01 15:03:37');

-- --------------------------------------------------------

--
-- Table structure for table `messages`
--

CREATE TABLE `messages` (
  `id` int(11) NOT NULL,
  `sender_id` int(11) DEFAULT NULL,
  `receiver_id` int(11) DEFAULT NULL,
  `message` text DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `messages`
--

INSERT INTO `messages` (`id`, `sender_id`, `receiver_id`, `message`, `created_at`) VALUES
(1, 22, 41, 'hello mam !', '2026-04-17 05:06:12'),
(2, 41, 22, 'hello ! whats the progress of my child?', '2026-04-17 05:10:43'),
(3, 22, 41, 'yes here is the meeting link mam kindly join for a ptm session ', '2026-04-17 07:40:11'),
(4, 22, 41, 'https://us05web.zoom.us/j/87187035544?pwd=X69rCcQVWZ3f8Q6D1kGkMEOW2ehfdP.1', '2026-04-17 07:40:15');

-- --------------------------------------------------------

--
-- Table structure for table `payments`
--

CREATE TABLE `payments` (
  `id` int(11) NOT NULL,
  `student_id` int(11) DEFAULT NULL,
  `amount` int(11) DEFAULT NULL,
  `method` varchar(50) DEFAULT NULL,
  `transaction_id` varchar(100) DEFAULT NULL,
  `screenshot` varchar(255) DEFAULT NULL,
  `status` varchar(20) DEFAULT 'pending',
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `payments`
--

INSERT INTO `payments` (`id`, `student_id`, `amount`, `method`, `transaction_id`, `screenshot`, `status`, `created_at`) VALUES
(1, 43, 10000, 'bank', '47392874873248', NULL, 'pending', '2026-04-18 07:20:45'),
(2, 44, 10000, 'bank', '587578678', NULL, 'pending', '2026-04-18 07:54:47'),
(3, 48, 10000, 'bank', '134897198378', NULL, 'pending', '2026-04-25 16:38:18'),
(4, 49, 10000, 'bank', '36896418936', NULL, 'pending', '2026-04-25 16:41:44'),
(5, 50, 10000, 'bank', '7894739187498', NULL, 'pending', '2026-04-26 05:25:04');

-- --------------------------------------------------------

--
-- Table structure for table `ptm_requests`
--

CREATE TABLE `ptm_requests` (
  `id` int(11) NOT NULL,
  `parent_id` int(11) DEFAULT NULL,
  `teacher_id` int(11) DEFAULT NULL,
  `student_id` int(11) DEFAULT NULL,
  `date` date DEFAULT NULL,
  `time` varchar(20) DEFAULT NULL,
  `status` enum('pending','approved','rejected','completed') DEFAULT 'pending',
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `ptm_requests`
--

INSERT INTO `ptm_requests` (`id`, `parent_id`, `teacher_id`, `student_id`, `date`, `time`, `status`, `created_at`) VALUES
(1, NULL, 17, 28, '2026-04-11', '10:10', 'rejected', '2026-04-10 10:19:37'),
(2, NULL, 17, 35, '2026-04-12', '12:00', 'rejected', '2026-04-10 10:24:54'),
(3, NULL, 22, 23, '2026-04-11', '10:00', 'pending', '2026-04-10 17:00:58'),
(4, NULL, 22, 40, '2026-04-18', '22:00', 'completed', '2026-04-11 04:59:40'),
(5, NULL, 22, 40, '2026-04-22', '10:10', 'completed', '2026-04-13 07:56:38'),
(6, NULL, 22, 40, '2026-04-17', '10:22', 'completed', '2026-04-17 04:36:18'),
(7, NULL, 22, 40, '2026-04-17', '11:11', 'approved', '2026-04-17 04:55:41');

-- --------------------------------------------------------

--
-- Table structure for table `results`
--

CREATE TABLE `results` (
  `id` int(11) NOT NULL,
  `student_id` int(11) NOT NULL,
  `teacher_id` int(11) NOT NULL,
  `type` enum('assignment','quiz','mid','final') NOT NULL,
  `title` varchar(255) DEFAULT NULL,
  `marks` int(11) NOT NULL,
  `total` int(11) NOT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `results`
--

INSERT INTO `results` (`id`, `student_id`, `teacher_id`, `type`, `title`, `marks`, `total`, `created_at`) VALUES
(5, 40, 22, 'assignment', 'Surah bakrah ', 9, 10, '2026-04-13 08:36:12'),
(6, 40, 22, 'quiz', 'Quiz', 9, 10, '2026-04-13 08:36:40'),
(7, 40, 22, 'mid', 'mid exam', 30, 40, '2026-04-13 08:37:02'),
(8, 40, 22, 'final', 'final exam ', 30, 40, '2026-04-13 08:37:31');

-- --------------------------------------------------------

--
-- Table structure for table `teacher_availability`
--

CREATE TABLE `teacher_availability` (
  `id` int(11) NOT NULL,
  `teacher_id` int(11) DEFAULT NULL,
  `day` varchar(20) DEFAULT NULL,
  `slot` varchar(50) DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `teacher_availability`
--

INSERT INTO `teacher_availability` (`id`, `teacher_id`, `day`, `slot`, `created_at`) VALUES
(4, 22, 'Monday', '9AM to 10AM', '2026-04-09 02:40:59'),
(5, 22, 'Tuesday', '10AM to 11AM', '2026-04-09 02:41:17'),
(6, 22, 'Wednesday', '11AM to 12PM', '2026-04-09 02:41:49'),
(7, 17, 'Monday', '10AM -11AM', '2026-04-10 10:25:33'),
(8, 17, 'Tuesday', '12PM-01PM', '2026-04-10 10:26:02'),
(9, 22, 'Thursday', '8AM-9AM', '2026-04-10 16:59:48'),
(10, 17, 'monday', '5pm-6pm', '2026-04-11 03:30:22'),
(11, 17, 'monday', '5pm-6pm', '2026-04-11 03:30:24'),
(12, 17, 'monday', '5pm-6pm', '2026-04-11 03:40:17');

-- --------------------------------------------------------

--
-- Table structure for table `users`
--

CREATE TABLE `users` (
  `id` int(11) NOT NULL,
  `name` varchar(100) DEFAULT NULL,
  `email` varchar(100) DEFAULT NULL,
  `password` varchar(255) DEFAULT NULL,
  `role` enum('admin','teacher','student','parent') DEFAULT 'student',
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `course_id` int(11) DEFAULT NULL,
  `teacher_id` int(11) DEFAULT NULL,
  `parent_id` int(11) DEFAULT NULL,
  `progress` int(11) DEFAULT 0,
  `is_paid` tinyint(4) DEFAULT 0,
  `status` enum('pending','approved','rejected') DEFAULT 'pending'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `users`
--

INSERT INTO `users` (`id`, `name`, `email`, `password`, `role`, `created_at`, `course_id`, `teacher_id`, `parent_id`, `progress`, `is_paid`, `status`) VALUES
(2, 'student1', 'student1@gmail.com', '$2b$10$lXfFV2bOcPK9Y2StaroeCOEPkpDOzVFIZ6.FpAlKDWabdQXJFj9w6', 'student', '2026-04-01 14:41:02', NULL, NULL, NULL, 0, 1, 'pending'),
(3, 'Hafiz sahab', 'Hafiz@gmail.com', '$2b$10$FKHvlTbjrNwJEiXSqICQNu8Hv5SyfpRfyPL6U3LC47/fVYRYeT6eC', 'teacher', '2026-04-01 15:22:56', NULL, NULL, NULL, 0, 0, 'approved'),
(4, 'Ameen sahab', 'ameen@gmail.com', '$2b$10$nW7UvjE53rYlgUTXGtPeM.yzOQHg4VNjl5yvoE29zjZO1i3hyovlK', 'teacher', '2026-04-01 15:32:49', 6, NULL, NULL, 0, 0, 'approved'),
(5, 'parent', 'parent@gmail.com', '$2b$10$OJ.8v4oI5Pbi.5CBolnhhepYL3WA3DY0xZ.T3gjGC35gCwfiEAZr2', 'parent', '2026-04-02 03:57:50', 6, NULL, NULL, 0, 0, 'pending'),
(6, 'ali', 'student2@gmail.com', '$2b$10$gnrZ0QAYwIawNT5jI.kkLuMoczKdVrYvTsDiHjFIU8ycho6Cv1HcC', 'student', '2026-04-02 04:34:09', NULL, NULL, NULL, 0, 1, 'pending'),
(7, 'parent2', 'parent2@gmail.com', '$2b$10$KkA3MnjcdbuCzADmc2F8ouj8zDDPX2uW8AK8hLz5V2wDWpZIiZsb6', 'parent', '2026-04-02 04:35:07', NULL, NULL, NULL, 0, 0, 'pending'),
(8, 'Saad', 'Saad@gmail.com', '$2b$10$yrxispgHbHtGHWRPpUgvwOOHCEEbC4ai0qoWvuAn20mGAxk1e4t2O', 'student', '2026-04-02 06:55:05', NULL, NULL, NULL, 0, 1, 'pending'),
(9, 'ahmad', 'ahmad@gmail.com', '$2b$10$QZR6AJHky8fhAHRSyHRiK.ulbNA8RE0QGCECkf6Y8VlnGJ3aKVP.G', 'student', '2026-04-02 07:24:35', NULL, NULL, 20, 0, 1, 'pending'),
(10, 'abdullah', 'abdullah@gmail.com', '$2b$10$KT4npX7nReN/nk3CGsPH7OyRAdl5om9UJN8yNdfnhS.oFd.HAaK4m', 'student', '2026-04-02 07:32:43', NULL, NULL, NULL, 0, 1, 'pending'),
(11, 'bilal', 'bilal@gmail.com', '$2b$10$0k4RkvGExtp2VfSykSsWB.KWnLVsD36e224zxah6p1s7qFY1NxaK2', 'student', '2026-04-02 07:45:22', NULL, 4, NULL, 0, 1, 'pending'),
(12, 'Samreen', 'samreen@gmail.com', '$2b$10$YJ46Wh0EpxOVv6a/VpGoFeHBnZmhL66Uwo/wQqgyVnKG9BITjVQOm', 'student', '2026-04-02 08:26:07', NULL, NULL, 21, 0, 1, 'pending'),
(13, 'student3', 'student3@gmail.com', '$2b$10$5SN5TWSV3sQWjudSJ6Icde6sf/niUKwYTdUF/UKGjCxWDYI8sQeAK', 'student', '2026-04-02 08:28:21', NULL, 4, NULL, 0, 1, 'pending'),
(14, 'Student4', 'Student4@gmail.com', '$2b$10$T3bKA0Wc4FSprR4P1TFKN.g1qr82wv7t5w7nSyKwpLENXN2IOZSiS', 'student', '2026-04-02 10:33:11', NULL, 4, NULL, 0, 1, 'pending'),
(15, 'Student5', 'Student5@gmail.com', '$2b$10$vT2kq40SD3x.YqIlWd72seF6S0h7W9IILqrRJjrL68Famuy67P5Cy', 'student', '2026-04-02 10:37:47', 6, 4, NULL, 0, 1, 'pending'),
(16, 'Student6', 'Student6@gmail.com', '$2b$10$DWygXTXirCZMefTliRZlmuxkx3S334JblDldvfPiNaQsh7EeMYGiW', 'student', '2026-04-02 10:46:56', 6, 4, NULL, 0, 1, 'pending'),
(17, 'umar', 'umar.pixionstudio@gmail.com', '$2b$10$qr6VDdx2AUJU.V8D3gDJn.352j2HtOE/OBFPXMjOIEUMMPwEkgLhC', 'teacher', '2026-04-02 10:54:40', 1, NULL, NULL, 0, 0, 'approved'),
(18, 'papajohn', 'papajohn@gmail.com', '$2b$10$J8eG9/O.4P0EOlxEyd5uvumXsGHijFrQ7zWWmY8Zz7yePXhZE6FD6', 'parent', '2026-04-02 10:56:03', NULL, NULL, NULL, 0, 0, 'pending'),
(21, 'parent2', 'ahmad2@gmail.com', '$2b$10$7q0vTNDGQ29eOTURPnp5s.z.BjSWTO/7waQeIz0P2yDzpaCvF8sP.', 'parent', '2026-04-02 15:26:05', NULL, NULL, NULL, 0, 0, 'pending'),
(22, 'Saira', 'saira@gmail.com', '$2b$10$sGbMxh4xgYzbXLU1aNsf1OjYjP7WH2rpOkFKk2zNjejptqxOaPU4i', 'teacher', '2026-04-02 15:30:23', 1, NULL, NULL, 0, 0, 'approved'),
(23, 'Maira', 'maira@gmail.com', '$2b$10$nhkq4gyKFFZgTIApPIacTOf3r1cIJq3j1SJsb3S6yme1Z5cFXy.gG', 'student', '2026-04-02 15:30:55', 1, 22, 24, 2, 1, 'pending'),
(24, 'haya', 'haya@gmail.com', '$2b$10$TfEV.JkqSbolREEy0WXM2usAKZGj4Cbq4LyvEkzyB09Q/cOfJ8TPu', 'parent', '2026-04-02 15:31:35', NULL, NULL, NULL, 0, 0, 'pending'),
(25, 'random', 'random@gmail.com', '$2b$10$bLfWR2YoOaytV9iVaeHSnexf6E.0XAjm9eoE/W6APu/iHFmGBI4EO', 'student', '2026-04-08 13:22:46', 6, 4, NULL, 0, 1, 'pending'),
(26, 'random2', 'random2@gmail.com', '$2b$10$ZARIMEqIavzf14XJouAZ9uWXIkkpTJMakWz3yfyMJDJeGXOqR0Mgy', 'student', '2026-04-08 13:36:24', 1, 22, NULL, 4, 1, 'pending'),
(27, 'random3', 'random3@gmail.com', '$2b$10$3BDY.ICFcn4cRFA.hnZhDOR5kz2pATjATMSY.xtDWUiRwzL1BBLiq', 'student', '2026-04-08 13:41:58', 6, 4, NULL, 0, 1, 'pending'),
(28, 'random4', 'random4@gmail.com', '$2b$10$0ZI06LXkscjXcz0XV19FT.GfH4u7Tplakd3ofulQkacfVf4.81Pr6', 'student', '2026-04-08 13:46:50', 1, 17, 34, 3, 1, 'pending'),
(29, 'random5', 'random5@gmail.com', '$2b$10$ACDwrY9DvLzg1pN4wi0QcOPeifMXx/POzSCUNJ6FYNm3Ny.OTfwae', 'student', '2026-04-08 13:53:25', NULL, NULL, NULL, 0, 1, 'pending'),
(30, 'random6', 'random6@gmail.com', '$2b$10$w2luueKpLvollUjl3jPQZe28/ARAq2cQrRWpUQ/RS.ELHh.ZiFZQi', 'student', '2026-04-08 14:34:52', 1, 22, NULL, 4, 1, 'pending'),
(31, 'aliyan', 'aliyan@gmail.com', '$2b$10$kCRDFXZ5zRxLda2nxgaL0uT/7GmZsG0trSl5PUSHJueyNI5ziGXeu', 'student', '2026-04-08 14:49:38', 1, 17, NULL, 3, 1, 'pending'),
(32, 'random7', 'random7@gmail.com', '$2b$10$Cj5/8T7a337TOfBFS3cZn.7mBc5FUXprW8fDxnvt3lwM6xRHqZUAC', 'student', '2026-04-08 15:00:39', 1, 22, 33, 4, 1, 'pending'),
(33, 'random7kabaap', 'random7FA@gmail.com', '$2b$10$AkHibfK8wtYaVTWunJuT5unm0emRPMcyoaFNAxiOQMaeXaQeumPfu', 'parent', '2026-04-08 15:01:51', NULL, NULL, NULL, 1, 0, 'pending'),
(34, 'randombaap', 'randombaap@gmail.com', '$2b$10$Ac7Sv4bOKas/C4T0dJw3wudYR/6pyvlw9vTtZrqGfjL1wooEr/Cf2', 'parent', '2026-04-09 02:17:19', NULL, NULL, NULL, 0, 0, 'pending'),
(35, 'ben', 'ben@gmail.com', '$2b$10$aVEp7U4WlMUBL4mHpLO.3uz1XHVTOcYgNwUQxaNTUy1MJsEbCklcW', 'student', '2026-04-10 09:52:41', 1, 17, 36, 3, 1, 'pending'),
(36, 'benFather', 'benFa@gmail.com', '$2b$10$S2A8k18t4GjCHGQ2lxjaLO8jDGOdvQnL2Xa0Cn4Goj2LLBFQQOL3.', 'parent', '2026-04-10 09:53:33', NULL, NULL, NULL, 0, 0, 'pending'),
(37, 'ali ', 'Ali212@gmail.com', '$2b$10$kWuqKvibGKk1.Pfl2U94beo2.CNJVitZsVDnDtSyNLQNX4hLXEX/i', 'student', '2026-04-10 17:01:40', 1, 22, 39, 0, 1, 'pending'),
(39, 'Ali_ka_Baap', 'ahmad3@gmail.com', '$2b$10$m6AQk3V2kcePo1dvn19vt.BK25r53hK.a5s0WevYlzF984kI3P5Nq', 'parent', '2026-04-10 17:02:58', NULL, NULL, NULL, 0, 0, 'pending'),
(40, 'Gwen', 'Gwen123@gmail.com', '$2b$10$SlbQoBeq/0TEetGKrEiFxe9I0leTkqu5r6XBXIi6l64VTOKNKllT6', 'student', '2026-04-11 04:57:16', 1, 22, 41, 6, 1, 'pending'),
(41, 'Gwen_Mother', 'mj123@gmail.com', '$2b$10$9Xo3vf5McII.MLmJuOqkjO/SvapLlyIUf..ThD1dDSJwN.yuIPeYW', 'parent', '2026-04-11 04:58:06', NULL, NULL, NULL, 0, 0, 'pending'),
(42, 'Mahnoor', 'mahnoor@gmail.com', '$2b$10$WB1kpycLr2.rsQeeHFMY5.3s1EUBtCYM2RiOcOjPstNp2RD1OEKIS', 'student', '2026-04-18 05:11:38', 1, 17, NULL, 0, 1, 'pending'),
(43, 'iqbal', 'iqbal@gmail.com', '$2b$10$pKuEzTH5zEsMKwxNDcFqx.6OVxRA9SllrrdYq5/ROu5ZqXjydbJLC', 'student', '2026-04-18 05:37:23', 6, 4, NULL, 0, 1, 'pending'),
(44, 'Mahi', 'Mahi123@gmail.com', '$2b$10$yl.SaTDx22a.Ned9nlX0luY5cYWZRHIg4CW188Yex1VsViBZ/ebLG', 'student', '2026-04-18 07:53:47', 1, 17, NULL, 0, 1, 'pending'),
(45, 'Admin', 'admin@gmail.com', 'admin123', 'admin', '2026-04-23 04:00:31', NULL, NULL, NULL, 0, 0, 'pending'),
(46, 'ahmadT', 'ahmadt@gmail.com', '$2b$10$owbXDTDWqQXrqSnbMsNHfOHD5YiYwIdgFxnXo.R5miC4405aFOarC', 'teacher', '2026-04-24 13:22:04', NULL, NULL, NULL, 0, 0, 'approved'),
(47, 'Testing', 'testing@gmail.com', '$2b$10$VN2z8Msgve.gpOqbBW404uhoweINf3FCJ2jah1y4t3JEzcZL.2UMa', 'teacher', '2026-04-24 14:25:42', NULL, NULL, NULL, 0, 0, 'approved'),
(48, 'kevin', 'kevin@gmail.com', '$2b$10$1CQE.1ZwhQKOPlrM4nvItOw.YYDRefSVsjW2dAfOugP2eH7iJ3fQK', 'student', '2026-04-25 16:37:59', 1, 17, NULL, 0, 1, 'pending'),
(49, 'sajal', 'sajal@gmail.com', '$2b$10$PZXYQvASBrJmRSOOPBaun.rYfrKsIsKOopRuzBg2YhVMGFmUIvSCW', 'student', '2026-04-25 16:41:31', 1, 17, NULL, 0, 1, 'pending'),
(50, 'Ahmadali', 'ahmadali123@gmail.com', '$2b$10$1MIIU8wyoEjy7oiu2VpwaOEfneKVxGnvK/coiIJ.McMd9eWquTgCi', 'student', '2026-04-26 05:24:51', 1, 17, NULL, 0, 1, 'pending'),
(51, 'alan', 'alan@gmail.com', '$2b$10$JYFLd057VV1/NvC4FU64Aew4lDpBvo58Ha7J06DUZp9rycxq2FLg2', 'teacher', '2026-04-26 05:27:44', 1, NULL, NULL, 0, 0, 'approved');

--
-- Indexes for dumped tables
--

--
-- Indexes for table `attendance`
--
ALTER TABLE `attendance`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `courses`
--
ALTER TABLE `courses`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `messages`
--
ALTER TABLE `messages`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `payments`
--
ALTER TABLE `payments`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `ptm_requests`
--
ALTER TABLE `ptm_requests`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `results`
--
ALTER TABLE `results`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `teacher_availability`
--
ALTER TABLE `teacher_availability`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `users`
--
ALTER TABLE `users`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `email` (`email`),
  ADD KEY `course_id` (`course_id`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `attendance`
--
ALTER TABLE `attendance`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=22;

--
-- AUTO_INCREMENT for table `courses`
--
ALTER TABLE `courses`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=7;

--
-- AUTO_INCREMENT for table `messages`
--
ALTER TABLE `messages`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=5;

--
-- AUTO_INCREMENT for table `payments`
--
ALTER TABLE `payments`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=6;

--
-- AUTO_INCREMENT for table `ptm_requests`
--
ALTER TABLE `ptm_requests`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=8;

--
-- AUTO_INCREMENT for table `results`
--
ALTER TABLE `results`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=9;

--
-- AUTO_INCREMENT for table `teacher_availability`
--
ALTER TABLE `teacher_availability`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=13;

--
-- AUTO_INCREMENT for table `users`
--
ALTER TABLE `users`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=52;

--
-- Constraints for dumped tables
--

--
-- Constraints for table `users`
--
ALTER TABLE `users`
  ADD CONSTRAINT `users_ibfk_1` FOREIGN KEY (`course_id`) REFERENCES `courses` (`id`) ON DELETE SET NULL;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
