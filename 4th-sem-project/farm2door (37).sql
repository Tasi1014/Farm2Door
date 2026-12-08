-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Generation Time: Dec 08, 2026 at 05:26 AM
-- Server version: 10.4.32-MariaDB
-- PHP Version: 8.0.30

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `farm2door`
--

-- --------------------------------------------------------

--
-- Table structure for table `cart`
--

CREATE TABLE `cart` (
  `cart_id` int(11) NOT NULL,
  `customer_id` int(11) NOT NULL,
  `product_id` int(11) NOT NULL,
  `quantity` int(11) NOT NULL DEFAULT 1,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `cart`
--

INSERT INTO `cart` (`cart_id`, `customer_id`, `product_id`, `quantity`, `created_at`) VALUES
(147, 5, 2, 1, '2026-06-06 15:17:12');

-- --------------------------------------------------------

--
-- Table structure for table `contactus`
--

CREATE TABLE `contactus` (
  `id` int(11) NOT NULL,
  `Name` varchar(50) NOT NULL,
  `Email` varchar(50) NOT NULL,
  `Message` varchar(255) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `contactus`
--

INSERT INTO `contactus` (`id`, `Name`, `Email`, `Message`) VALUES
(1, 'Tashi Sherpa', 'sherpajack3@gmail.com', 'Hello i wanted to register for the farmer what are the steps can you please guide me'),
(2, 'Messi', 'messitasi10@gmail.com', 'Hello Php'),
(3, 'Tasi Sherpa', 'nehajack3@gmail.com', 'sf'),
(4, 'Reshma', 'sherpajack3@gmailcom', 'hello'),
(5, 'Neha Mahto', 'neha333@gmail.com', 'Hello '),
(14, 'Neha Mahto', 'mahtoneha2555@gmail.com', 'Hello i wanted to know more about Farm2Door'),
(15, 'Tasi Sherpa', 'pasangbca23@oic.edu.np', 'Hello i wanted to know more about Farm2Door'),
(16, 'Tasi Sherpa', 'mahtoneha2555@gmail.com', 'hello'),
(17, 'Tasi Sherpa', 'mahtoneha2555@gmail.com', 'Heklsfv'),
(18, 'Tasi Sherpa', 'mahtoneha2555@gmail.com', 'Heklsfv'),
(19, 'Tasi Sherpa', 'mahtoneha2555@gmail.com', 'Heklsfv'),
(20, 'Tashi ', 'pasangbca23@oic.edu.np', 'hello'),
(21, 'Neha Mahto', 'mahtoneha2555@gmail.com', 'sdfdg'),
(22, 'Ram Karki', 'pasangbca23@oic.edu.np', 'Improved the SMPT user feedbackdelay by loading the task ni background'),
(23, 'Messi', 'pasangbca23@oic.edu.np', 'Hello i wanted to know more about your project\\r\\n'),
(24, 'Tasi Sherpa', 'pasangbca23@oic.edu.np', 'Hello'),
(25, 'Neha Mahto', 'pasangbca23@oic.edu.np', 'Hello i wanted to know more about you guys'),
(26, 'Tasi Sherpa', 'pasangbca23@oic.edu.np', 'hi'),
(27, 'Tasi Sherpa', 'pasangbca23@oic.edu.np', 'Hi'),
(28, 'Neha Mahto', 'mahtoneha2555@gmail.com', 'hi'),
(29, 'Neha Mahto', 'mahtoneha2555@gmail.com', 'Hi'),
(30, 'Tomatoes', 'sherpajack3@gmailcom', 'hello\\r\\n'),
(31, 'Tomatoes', 'sherpajack3@gmailcom', 'hello\\r\\n'),
(32, 'Tasi Sherpa', 'sherpajack3@gmail.com', 'Hello'),
(33, 'Neha Mahto', 'mahtoneha2555@gmail.com', 'Hello i wanted to know how to register '),
(34, 'anmol jogi', 'sherpajack3@gmail.com', 'hieee chor'),
(35, 'Tasi Sherpa', 'mahtoneha2555@gmail.com', 'Hello farm2door');

-- --------------------------------------------------------

--
-- Table structure for table `customer_registration`
--

CREATE TABLE `customer_registration` (
  `id` int(11) NOT NULL,
  `firstName` varchar(255) NOT NULL,
  `lastName` varchar(255) NOT NULL,
  `Email` varchar(50) NOT NULL,
  `Phone` varchar(15) DEFAULT NULL,
  `Address` varchar(255) NOT NULL,
  `Password` varchar(255) NOT NULL,
  `Terms` tinyint(1) NOT NULL,
  `status` enum('active','blocked') DEFAULT 'active',
  `reset_token` varchar(100) DEFAULT NULL,
  `reset_expires` datetime DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `customer_registration`
--

INSERT INTO `customer_registration` (`id`, `firstName`, `lastName`, `Email`, `Phone`, `Address`, `Password`, `Terms`, `status`, `reset_token`, `reset_expires`) VALUES
(2, 'Tasi', 'Sherpa', 'sherpajack3@gmail.com', '9803901467', 'Kapan, Aakashedhara', '$2y$10$tVvLNViMOM1vSpl1xWRbNeE9z.NL6KjhGVgXxKIIyTtPQ/mWysdQW', 1, 'active', NULL, NULL),
(4, 'Neha', 'Mahto', 'rappid56@gmail.com', '9813132648', 'gatthaghar', '$2y$10$0eKGtHdHTNND4N/pgZPTP.CdJK1H7TnhTMn6uOvPtjZvJrVX4TxXq', 1, 'active', NULL, NULL),
(5, 'Neha', 'Mahto', 'mahtoneha2555@gmail.com', '9823782211', 'Bhaktapur, Gatthaghar', '$2y$10$vvVZgTQVwZTPII4oSX4Uz.jiGOgE4GV7ZeU1w3hpN/uvr6ESQCTEC', 1, 'active', NULL, NULL),
(6, 'Pasang', 'Tasi Sherpa', 'pasangbca23@oic.edu.np', '9803901467', 'kapan, Aakashedhara', '$2y$10$/JicFmEOOmABJlfp3lD/DOLT7pcAHSAVwwcZ5l2Chd0awNgBodt22', 1, 'active', NULL, NULL),
(7, 'Namrata', 'Bomjan', 'namratabca23@oic.edu.np', '9813132648', 'Pepsicola, Lalitpur', '$2y$10$GUoIqN/QjHyWhjCy6ne6eecF2uqbTE4irly/qxk7ESXxALY7A8aJi', 1, 'active', NULL, NULL),
(8, 'Bimal', 'Sherpa', 'sherpabimal09@gmail.com', '9823782211', 'kapan, Aakashedhara', '$2y$10$i.rRwgbV21po/to92Quim.FmAAX2YKkT.UNWKqiQMXUxmQtZEU.gG', 1, 'blocked', NULL, NULL),
(9, 'Ram', 'Khatri', 'ram@gmail.com', '9803901467', 'Kapan, Aakashedhara', '$2y$10$fYHq32zQKbci4Uq6Pv.SnOaMV0R4I47uT3d38Ks0hhHWm23DNH.1C', 1, 'active', NULL, NULL);

-- --------------------------------------------------------

--
-- Table structure for table `farmer_registration`
--

CREATE TABLE `farmer_registration` (
  `farmer_id` int(11) NOT NULL,
  `firstName` varchar(100) NOT NULL,
  `lastName` varchar(100) NOT NULL,
  `Email` varchar(100) NOT NULL,
  `Password` varchar(255) NOT NULL,
  `Phone` varchar(15) DEFAULT NULL,
  `Address` varchar(255) DEFAULT NULL,
  `Terms` tinyint(1) NOT NULL,
  `created_at` datetime DEFAULT current_timestamp(),
  `status` enum('active','blocked') DEFAULT 'active',
  `reset_token` varchar(255) DEFAULT NULL,
  `reset_expires` datetime DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `farmer_registration`
--

INSERT INTO `farmer_registration` (`farmer_id`, `firstName`, `lastName`, `Email`, `Password`, `Phone`, `Address`, `Terms`, `created_at`, `status`, `reset_token`, `reset_expires`) VALUES
(1, 'Tashi', 'Sherpa', 'sherpajack3@gmail.com', '$2y$10$aUVNr5V5LKiB0UBbncctmef4TsLb39dPvhCDIs..MzPL4mZUpkmyq', '9803901467', 'Kapan, Aakashedhara', 1, '2025-11-22 21:51:42', 'active', NULL, NULL),
(2, 'Neha', 'Mahto', 'mahtoneha2555@gmail.com', '$2y$10$MgNXX8GqHDJpV2QG8xHY/eS5qj0sqEFtfSit90/qjiRG5aRe9xQmO', '9813132648', 'Gatthaghar', 1, '2025-12-15 17:43:08', 'active', NULL, NULL),
(4, 'Anmol', 'Jogi', 'anmol11@gmail.com', '$2y$10$AcBtaIQp9KarytV/5/CW8eQlnwogI6qD5J2RFiI53uTDsSLIRTuTe', '9823782211', 'Mandikatar kapan', 1, '2025-12-19 11:10:23', 'active', NULL, NULL);

-- --------------------------------------------------------

--
-- Table structure for table `orders`
--

CREATE TABLE `orders` (
  `order_id` int(11) NOT NULL,
  `customer_id` int(11) NOT NULL,
  `total_amount` decimal(10,2) NOT NULL,
  `order_status` enum('Pending','Processing','Dispatched','Received','Ready for Pickup','Fulfilled','Cancelled','Rejected') DEFAULT 'Pending',
  `order_date` timestamp NOT NULL DEFAULT current_timestamp(),
  `shipping_name` varchar(100) DEFAULT NULL,
  `shipping_phone` varchar(20) DEFAULT NULL,
  `shipping_address` text DEFAULT NULL,
  `shipping_notes` text DEFAULT NULL,
  `rejection_reason` text DEFAULT NULL,
  `cancellation_reason` text DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `orders`
--

INSERT INTO `orders` (`order_id`, `customer_id`, `total_amount`, `order_status`, `order_date`, `shipping_name`, `shipping_phone`, `shipping_address`, `shipping_notes`, `rejection_reason`, `cancellation_reason`) VALUES
(13, 2, 255.00, 'Fulfilled', '2025-12-19 17:12:47', 'Tasi Sherpa', '9803901467', 'Kapan, Aakashedhara', 'Call me when reached Nepal Bank', NULL, NULL),
(14, 2, 55.00, 'Cancelled', '2025-12-20 13:42:41', 'Tasi Sherpa', '9823712211', 'Gatthaghar Bus Stop', 'Call me when you reached Neha Suddha sakahari sweet and chat House', NULL, NULL),
(15, 2, 55.00, 'Fulfilled', '2025-12-21 02:18:56', 'Tasi Sherpa', '9803901467', 'Kapan, Aakashedhara', 'Call me when you reach Neha chat house', NULL, NULL),
(16, 5, 120.00, 'Rejected', '2025-12-21 02:29:03', 'Neha Mahto', '2147483647', 'Bhaktapur, Gatthaghar', 'Call me when you reached the location', 'No stock', NULL),
(18, 2, 55.00, 'Fulfilled', '2025-12-21 05:58:04', 'Tasi Sherpa', '2147483647', 'Kapan, Aakashedhara', '', NULL, NULL),
(19, 2, 80.00, 'Fulfilled', '2025-12-21 09:39:56', 'Tasi Sherpa', '2147483647', 'Kapan, Aakashedhara', '', NULL, NULL),
(20, 2, 120.00, 'Fulfilled', '2025-12-21 10:48:04', 'Tasi Sherpa', '2147483647', 'Kapan, Aakashedhara', '', NULL, NULL),
(21, 6, 120.00, 'Fulfilled', '2025-12-21 10:50:07', 'Pasang Tasi Sherpa', '9803901467', 'kapan, Aakashedhara', '', NULL, NULL),
(22, 6, 160.00, 'Fulfilled', '2025-12-21 12:39:27', 'Pasang Tasi Sherpa', '9818469725', 'kapan, Aakashedhara', 'Call me when you reached Nabil Bank', NULL, NULL),
(23, 2, 55.00, 'Cancelled', '2025-12-21 16:24:18', 'Tasi Sherpa', '2147483647', 'Kapan, Aakashedhara', '', 'Cancelled by customer', NULL),
(24, 2, 55.00, 'Cancelled', '2025-12-21 16:39:25', 'Tasi Sherpa', '2147483647', 'Kapan, Aakashedhara', '', NULL, 'Cancelled by customer'),
(25, 2, 80.00, 'Cancelled', '2025-12-21 16:42:10', 'Tasi Sherpa', '2147483647', 'Kapan, Aakashedhara', '', NULL, 'Cancelled by customer'),
(26, 2, 55.00, 'Fulfilled', '2025-12-21 16:43:37', 'Tasi Sherpa', '2147483647', 'Kapan, Aakashedhara', '', NULL, NULL),
(27, 2, 55.00, 'Cancelled', '2025-12-21 17:09:28', 'Tasi Sherpa', '2147483647', 'Kapan, Aakashedhara', '', 'Cancelled by customer', NULL),
(28, 2, 165.00, 'Cancelled', '2025-12-21 17:40:43', 'Tasi Sherpa', '2147483647', 'Kapan, Aakashedhara', '', NULL, 'Cancelled by customer'),
(29, 2, 95.00, 'Fulfilled', '2025-12-21 17:59:37', 'Tasi Sherpa', '2147483647', 'Kapan, Aakashedhara', '', NULL, NULL),
(30, 2, 175.00, 'Rejected', '2025-12-21 18:12:45', 'Tasi Sherpa', '2147483647', 'Kapan, Aakashedhara', '', 'No stock', NULL),
(31, 2, 120.00, 'Rejected', '2025-12-21 18:14:30', 'Tasi Sherpa', '2147483647', 'Kapan, Aakashedhara', '', 'No stock', NULL),
(32, 2, 380.00, 'Cancelled', '2025-12-22 04:59:40', 'Tasi Sherpa', '9803901467', 'Kapan, Aakashedhara', 'Call me when you reached Nabil Bank', NULL, 'Cancelled by customer'),
(33, 2, 190.00, 'Cancelled', '2025-12-22 05:29:16', 'Tasi Sherpa', '9803301576', 'Kapan, Aakashedhara', 'Near Nepal Bank', NULL, 'Cancelled by customer'),
(34, 2, 80.00, 'Fulfilled', '2025-12-22 05:35:38', 'Tasi Sherpa', '2147483647', 'Kapan, Aakashedhara', '', NULL, NULL),
(35, 2, 270.00, 'Rejected', '2025-12-22 05:55:56', 'Tasi Sherpa', '9813132648', 'Kapan, Aakashedhara', 'Nepal Bank', 'No Stock', NULL),
(36, 2, 215.00, 'Fulfilled', '2025-12-22 06:25:33', 'Tasi Sherpa', '9803901467', 'Kapan, Aakashedhara', 'Near Nabil Bank', NULL, NULL),
(37, 2, 95.00, 'Cancelled', '2025-12-22 06:36:18', 'Tasi Sherpa', '2147483647', 'Kapan, Aakashedhara', '', NULL, 'Cancelled by customer'),
(38, 2, 120.00, 'Fulfilled', '2025-12-22 15:47:40', 'Tasi Sherpa', '9803901467', 'Kapan, Aakashedhara', 'Near Prabhu Bank', NULL, NULL),
(39, 2, 150.00, 'Fulfilled', '2025-12-24 04:47:10', 'Tasi Sherpa', '2147483647', 'Kapan, Aakashedhara', '', NULL, NULL),
(40, 2, 150.00, 'Fulfilled', '2025-12-24 04:58:24', 'Tasi Sherpa', '2147483647', 'Kapan, Aakashedhara', '', NULL, NULL),
(41, 2, 200.00, 'Fulfilled', '2025-12-24 14:23:41', 'Tasi Sherpa', '9822334455', 'Kapan, Aakashedhara', 'Near Nabil Bank', NULL, NULL),
(42, 2, 340.00, 'Fulfilled', '2025-12-24 14:37:15', 'Tasi Sherpa', '2147483647', 'Kapan, Aakashedhara', '', NULL, NULL),
(52, 2, 160.00, 'Fulfilled', '2025-12-01 04:30:00', 'Test Customer', '9800000000', 'Kathmandu', NULL, NULL, NULL),
(53, 2, 215.00, 'Fulfilled', '2025-12-03 05:45:00', 'Test Customer', '9800000000', 'Kathmandu', NULL, NULL, NULL),
(54, 2, 320.00, 'Fulfilled', '2025-12-06 04:00:00', 'Test Customer', '9800000000', 'Kathmandu', NULL, NULL, NULL),
(55, 2, 275.00, 'Fulfilled', '2025-12-09 08:25:00', 'Test Customer', '9800000000', 'Kathmandu', NULL, NULL, NULL),
(56, 2, 320.00, 'Fulfilled', '2025-12-12 10:35:00', 'Test Customer', '9800000000', 'Kathmandu', NULL, NULL, NULL),
(57, 2, 275.00, 'Fulfilled', '2025-12-15 06:20:00', 'Test Customer', '9800000000', 'Kathmandu', NULL, NULL, NULL),
(58, 2, 400.00, 'Fulfilled', '2025-12-18 12:45:00', 'Test Customer', '9800000000', 'Kathmandu', NULL, NULL, NULL),
(59, 2, 330.00, 'Fulfilled', '2025-12-21 05:05:00', 'Test Customer', '9800000000', 'Kathmandu', NULL, NULL, NULL),
(60, 2, 320.00, 'Fulfilled', '2025-12-24 09:55:00', 'Test Customer', '9800000000', 'Kathmandu', NULL, NULL, NULL),
(61, 5, 330.00, 'Fulfilled', '2025-12-26 13:06:34', 'Neha Mahto', '9823782211', 'Bhaktapur, Gatthaghar', '', NULL, NULL),
(62, 5, 550.00, 'Fulfilled', '2025-12-26 13:07:14', 'Neha Mahto', '2147483647', 'Bhaktapur, Gatthaghar', '', NULL, NULL),
(63, 6, 600.00, 'Fulfilled', '2025-12-26 13:09:43', 'Pasang Tasi Sherpa', '2147483647', 'kapan, Aakashedhara', '', NULL, NULL),
(64, 6, 600.00, 'Fulfilled', '2025-12-26 13:10:03', 'Pasang Tasi Sherpa', '2147483647', 'kapan, Aakashedhara', '', NULL, NULL),
(65, 7, 670.00, 'Fulfilled', '2025-12-27 07:20:57', 'Namrata Bomjan', '9823623830', 'Pepsicola, Lalitpur', '', NULL, NULL),
(66, 2, 320.00, 'Fulfilled', '2025-12-28 08:08:46', 'Tasi Sherpa', '2147483647', 'Kapan, Aakashedhara', '', NULL, NULL),
(68, 2, 280.00, 'Cancelled', '2025-12-28 10:25:39', 'Tasi Sherpa', '2147483647', 'Kapan, Aakashedhara', '', NULL, 'Cancelled by customer'),
(69, 2, 500.00, 'Fulfilled', '2025-12-28 14:58:06', 'Tasi Sherpa', '9823782211', 'Kapan, Aakashedhara', 'Call me when reached nehachathouse', NULL, NULL),
(70, 5, 440.00, 'Dispatched', '2025-12-29 03:10:37', 'Neha Mahto', '9823782211', 'Bhaktapur, Gatthaghar', '', NULL, NULL),
(71, 5, 150.00, 'Fulfilled', '2025-12-29 04:16:53', 'Neha Mahto', '2147483647', 'Bhaktapur, Gatthaghar', '', NULL, NULL),
(72, 8, 200.00, 'Rejected', '2026-01-10 11:50:07', 'Bimal Sherpa', '2147483647', 'kapan, Aakashedhara', '', 'Out of Stock', NULL),
(73, 2, 200.00, 'Cancelled', '2026-02-05 12:08:18', 'Tasi Sherpa', '2147483647', 'Kapan, Aakashedhara', '', NULL, 'Cancelled by customer'),
(74, 2, 350.00, 'Fulfilled', '2026-02-05 16:53:34', 'Tasi Sherpa', '2147483647', 'Kapan, Aakashedhara', '', NULL, NULL),
(75, 5, 140.00, 'Dispatched', '2026-02-06 04:20:36', 'Neha Mahto', '2147483647', 'Bhaktapur, Gatthaghar', '', NULL, NULL),
(76, 2, 660.00, 'Fulfilled', '2026-02-06 13:00:18', 'Tasi Sherpa', '2147483647', 'Kapan, Aakashedhara', '', NULL, NULL),
(77, 2, 310.00, 'Fulfilled', '2026-02-17 01:24:39', 'Tasi Sherpa', '9803901467', 'Kapan, Aakashedhara', '', NULL, NULL),
(78, 2, 200.00, 'Fulfilled', '2026-02-17 02:09:58', 'Tasi Sherpa', '9803901467', 'Kapan, Aakashedhara', '', NULL, NULL),
(79, 5, 200.00, 'Received', '2026-02-17 06:08:18', 'Neha Mahto', '9823782211', 'Bhaktapur, Gatthaghar', '', NULL, NULL),
(80, 5, 888.00, 'Ready for Pickup', '2026-02-17 06:09:38', 'Neha Mahto', '9823782211', 'Bhaktapur, Gatthaghar', '', NULL, NULL),
(81, 5, 119.00, 'Fulfilled', '2026-02-17 06:45:54', 'Neha Mahto', '9823782211', 'Bhaktapur, Gatthaghar', '', NULL, NULL),
(82, 2, 490.00, 'Fulfilled', '2026-02-17 15:51:12', 'Tasi Sherpa', '9803901467', 'Kapan, Aakashedhara', '', NULL, NULL),
(83, 2, 150.00, 'Ready for Pickup', '2026-02-18 03:28:34', 'Tasi Sherpa', '9803901467', 'Kapan, Aakashedhara', 'Near Nepal Bank', NULL, NULL),
(84, 2, 150.00, 'Received', '2026-02-18 06:03:01', 'Tasi Sherpa', '9803901467', 'Kapan, Aakashedhara', '', NULL, NULL),
(85, 2, 140.00, 'Ready for Pickup', '2026-02-19 13:14:53', 'Tasi Sherpa', '9803901467', 'Kapan, Aakashedhara', '', NULL, NULL),
(86, 2, 290.00, 'Cancelled', '2026-02-19 13:22:33', 'Tasi Sherpa', '9803901467', 'Kapan, Aakashedhara', '', NULL, 'Cancelled by customer'),
(87, 2, 149.00, 'Cancelled', '2026-02-19 15:40:53', 'Tasi Sherpa', '9803901467', 'Kapan, Aakashedhara', '', NULL, 'Cancelled by customer'),
(89, 2, 140.00, 'Pending', '2026-02-21 04:51:59', 'Tasi Sherpa', '9803901467', 'Kapan, Aakashedhara', '', NULL, NULL),
(90, 2, 180.00, 'Pending', '2026-02-22 14:58:17', 'Tasi Sherpa', '9803901467', 'Kapan, Aakashedhara', '', NULL, NULL),
(91, 2, 420.00, 'Pending', '2026-02-22 15:04:27', 'Tasi Sherpa', '9803901467', 'Kapan, Aakashedhara', '', NULL, NULL),
(92, 2, 420.00, 'Processing', '2026-02-26 14:19:11', 'Tasi Sherpa', '9803901467', 'Kapan, Aakashedhara', '', NULL, NULL),
(93, 2, 200.00, 'Pending', '2026-02-27 01:04:33', 'Tasi Sherpa', '9803901467', 'Kapan, Aakashedhara', '', NULL, NULL),
(94, 2, 175.00, 'Pending', '2026-05-24 04:16:46', 'Tasi Sherpa', '9803901467', 'Kapan, Aakashedhara', '', NULL, NULL),
(95, 2, 170.00, 'Pending', '2026-06-02 05:33:42', 'Tasi Sherpa', '9803901467', 'Kapan, Aakashedhara', '', NULL, NULL),
(96, 2, 100.00, 'Pending', '2026-06-04 13:10:36', 'Tasi Sherpa', '9803901467', 'Kapan, Aakashedhara', '', NULL, NULL),
(97, 5, 109.99, 'Pending', '2026-06-06 15:16:58', 'Neha Mahto', '9823782211', 'Bhaktapur, Gatthaghar', '', NULL, NULL);

-- --------------------------------------------------------

--
-- Table structure for table `order_items`
--

CREATE TABLE `order_items` (
  `item_id` int(11) NOT NULL,
  `order_id` int(11) NOT NULL,
  `product_id` int(11) NOT NULL,
  `product_name` varchar(100) DEFAULT NULL,
  `image` varchar(255) DEFAULT NULL,
  `farmer_id` int(11) NOT NULL,
  `quantity` int(11) NOT NULL,
  `price_per_unit` decimal(10,2) NOT NULL,
  `subtotal` decimal(10,2) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `order_items`
--

INSERT INTO `order_items` (`item_id`, `order_id`, `product_id`, `product_name`, `image`, `farmer_id`, `quantity`, `price_per_unit`, `subtotal`) VALUES
(13, 13, 2, 'Carrot', '307093611c273e428a38715e69ce8c70.webp', 1, 1, 80.00, 80.00),
(14, 13, 8, 'Tomatoes', '86216febc2c40df4bfc9e5557338bf47.jpg', 1, 1, 55.00, 55.00),
(15, 13, 9, 'Potato', 'eaf9b1660a9a20ee074430e0c30fb875.jpg', 4, 1, 120.00, 120.00),
(16, 14, 8, 'Tomatoes', '86216febc2c40df4bfc9e5557338bf47.jpg', 1, 1, 55.00, 55.00),
(17, 15, 8, 'Tomatoes', '86216febc2c40df4bfc9e5557338bf47.jpg', 1, 1, 55.00, 55.00),
(18, 16, 9, 'Potato', 'eaf9b1660a9a20ee074430e0c30fb875.jpg', 4, 1, 120.00, 120.00),
(20, 18, 8, 'Tomatoes', '86216febc2c40df4bfc9e5557338bf47.jpg', 1, 1, 55.00, 55.00),
(21, 19, 2, 'Carrot', '307093611c273e428a38715e69ce8c70.webp', 1, 1, 80.00, 80.00),
(22, 20, 9, 'Potato', 'eaf9b1660a9a20ee074430e0c30fb875.jpg', 4, 1, 120.00, 120.00),
(23, 21, 9, 'Potato', 'eaf9b1660a9a20ee074430e0c30fb875.jpg', 4, 1, 120.00, 120.00),
(24, 22, 2, 'Carrot', '307093611c273e428a38715e69ce8c70.webp', 1, 2, 80.00, 160.00),
(25, 23, 8, 'Tomatoes', '86216febc2c40df4bfc9e5557338bf47.jpg', 1, 1, 55.00, 55.00),
(26, 24, 8, 'Tomatoes', '86216febc2c40df4bfc9e5557338bf47.jpg', 1, 1, 55.00, 55.00),
(27, 25, 2, 'Carrot', '307093611c273e428a38715e69ce8c70.webp', 1, 1, 80.00, 80.00),
(28, 26, 8, 'Tomatoes', '86216febc2c40df4bfc9e5557338bf47.jpg', 1, 1, 55.00, 55.00),
(29, 27, 8, 'Tomatoes', '86216febc2c40df4bfc9e5557338bf47.jpg', 1, 1, 55.00, 55.00),
(30, 28, 8, 'Tomatoes', '86216febc2c40df4bfc9e5557338bf47.jpg', 1, 3, 55.00, 165.00),
(31, 29, 10, 'Cauliflower', '4a0a2246dd7f28ad4fe17f87ae5fe884.jpg', 1, 1, 95.00, 95.00),
(32, 30, 8, 'Tomatoes', '86216febc2c40df4bfc9e5557338bf47.jpg', 1, 1, 55.00, 55.00),
(33, 30, 9, 'Potato', 'eaf9b1660a9a20ee074430e0c30fb875.jpg', 4, 1, 120.00, 120.00),
(34, 31, 9, 'Potato', 'eaf9b1660a9a20ee074430e0c30fb875.jpg', 4, 1, 120.00, 120.00),
(35, 32, 10, 'Cauliflower', '4a0a2246dd7f28ad4fe17f87ae5fe884.jpg', 1, 4, 95.00, 380.00),
(36, 33, 10, 'Cauliflower', '4a0a2246dd7f28ad4fe17f87ae5fe884.jpg', 1, 2, 95.00, 190.00),
(37, 34, 2, 'Carrot', '307093611c273e428a38715e69ce8c70.webp', 1, 1, 80.00, 80.00),
(38, 35, 10, 'Cauliflower', '4a0a2246dd7f28ad4fe17f87ae5fe884.jpg', 1, 2, 95.00, 190.00),
(39, 35, 2, 'Carrot', '307093611c273e428a38715e69ce8c70.webp', 1, 1, 80.00, 80.00),
(40, 36, 10, 'Cauliflower', '4a0a2246dd7f28ad4fe17f87ae5fe884.jpg', 1, 1, 95.00, 95.00),
(41, 36, 9, 'Potato', 'eaf9b1660a9a20ee074430e0c30fb875.jpg', 4, 1, 120.00, 120.00),
(42, 37, 10, 'Cauliflower', '4a0a2246dd7f28ad4fe17f87ae5fe884.jpg', 1, 1, 95.00, 95.00),
(43, 38, 9, 'Potato', 'eaf9b1660a9a20ee074430e0c30fb875.jpg', 4, 1, 120.00, 120.00),
(44, 39, 26, 'Beetroot', '9056643f88417a2e2f0ff86ab2644119.jpg', 2, 1, 150.00, 150.00),
(45, 40, 26, 'Beetroot', '9056643f88417a2e2f0ff86ab2644119.jpg', 2, 1, 150.00, 150.00),
(46, 41, 25, 'Chilly', '32a20b9d8ef2f21d80df087dd3db07fd.jpg', 2, 1, 200.00, 200.00),
(47, 42, 25, 'Chilly', '32a20b9d8ef2f21d80df087dd3db07fd.jpg', 2, 1, 200.00, 200.00),
(48, 42, 23, 'Corn', '73a9ab3a15ddfd50a57fa067455fc99b.jpg', 2, 1, 140.00, 140.00),
(67, 52, 2, 'Carrot', '307093611c273e428a38715e69ce8c70.webp', 1, 2, 80.00, 160.00),
(68, 53, 2, 'Carrot', '307093611c273e428a38715e69ce8c70.webp', 1, 1, 80.00, 80.00),
(69, 53, 8, 'Tomatoes', '86216febc2c40df4bfc9e5557338bf47.jpg', 1, 1, 55.00, 55.00),
(70, 54, 8, 'Tomatoes', '86216febc2c40df4bfc9e5557338bf47.jpg', 1, 2, 55.00, 110.00),
(71, 54, 9, 'Potato', 'eaf9b1660a9a20ee074430e0c30fb875.jpg', 1, 1, 120.00, 120.00),
(72, 55, 10, 'Cauliflower', '4a0a2246dd7f28ad4fe17f87ae5fe884.jpg', 1, 1, 95.00, 95.00),
(73, 55, 2, 'Carrot', '307093611c273e428a38715e69ce8c70.webp', 1, 1, 80.00, 80.00),
(74, 56, 11, 'Mushroom', '88a9716545ebcd70f067487af1e2686b.jpg', 1, 1, 150.00, 150.00),
(75, 56, 8, 'Tomatoes', '86216febc2c40df4bfc9e5557338bf47.jpg', 1, 1, 55.00, 55.00),
(76, 57, 9, 'Potato', 'eaf9b1660a9a20ee074430e0c30fb875.jpg', 1, 1, 120.00, 120.00),
(77, 57, 8, 'Tomatoes', '86216febc2c40df4bfc9e5557338bf47.jpg', 1, 1, 55.00, 55.00),
(78, 58, 2, 'Carrot', '307093611c273e428a38715e69ce8c70.webp', 1, 2, 80.00, 160.00),
(79, 58, 11, 'Mushroom', '88a9716545ebcd70f067487af1e2686b.jpg', 1, 1, 150.00, 150.00),
(80, 59, 2, 'Carrot', '307093611c273e428a38715e69ce8c70.webp', 1, 1, 80.00, 80.00),
(81, 59, 8, 'Tomatoes', '86216febc2c40df4bfc9e5557338bf47.jpg', 1, 2, 55.00, 110.00),
(82, 60, 9, 'Potato', 'eaf9b1660a9a20ee074430e0c30fb875.jpg', 1, 2, 120.00, 240.00),
(83, 60, 8, 'Tomatoes', '86216febc2c40df4bfc9e5557338bf47.jpg', 1, 1, 55.00, 55.00),
(84, 61, 8, 'Tomatoes', '86216febc2c40df4bfc9e5557338bf47.jpg', 1, 6, 55.00, 330.00),
(85, 62, 8, 'Tomatoes', '86216febc2c40df4bfc9e5557338bf47.jpg', 1, 10, 55.00, 550.00),
(86, 63, 20, 'Onion', '093ee64a8b95ac7d86fa3f1c1620cafe.jpg', 4, 5, 120.00, 600.00),
(87, 64, 20, 'Onion', '093ee64a8b95ac7d86fa3f1c1620cafe.jpg', 4, 5, 120.00, 600.00),
(88, 65, 20, 'Onion', '093ee64a8b95ac7d86fa3f1c1620cafe.jpg', 4, 1, 120.00, 120.00),
(89, 65, 21, 'Ginger', 'ff22d08c8a0d18255695140f1df8949d.jpg', 2, 2, 220.00, 440.00),
(90, 65, 8, 'Tomatoes', '86216febc2c40df4bfc9e5557338bf47.jpg', 1, 2, 55.00, 110.00),
(91, 66, 22, 'Cucumber', '70d6f2c2a30ca9066f8021acfabd3713.jpg', 2, 1, 100.00, 100.00),
(92, 66, 21, 'Ginger', 'ff22d08c8a0d18255695140f1df8949d.jpg', 2, 1, 220.00, 220.00),
(94, 68, 23, 'Corn', '73a9ab3a15ddfd50a57fa067455fc99b.jpg', 2, 2, 140.00, 280.00),
(95, 69, 25, 'Chilly', '32a20b9d8ef2f21d80df087dd3db07fd.jpg', 2, 1, 200.00, 200.00),
(96, 69, 26, 'Beetroot', '9056643f88417a2e2f0ff86ab2644119.jpg', 2, 2, 150.00, 300.00),
(97, 70, 25, 'Chilly', '32a20b9d8ef2f21d80df087dd3db07fd.jpg', 2, 1, 200.00, 200.00),
(98, 70, 9, 'Potato', 'eaf9b1660a9a20ee074430e0c30fb875.jpg', 4, 2, 120.00, 240.00),
(99, 71, 26, 'Beetroot', '9056643f88417a2e2f0ff86ab2644119.jpg', 2, 1, 150.00, 150.00),
(100, 72, 25, 'Chilly', '32a20b9d8ef2f21d80df087dd3db07fd.jpg', 2, 1, 200.00, 200.00),
(101, 73, 25, 'Chilly', '32a20b9d8ef2f21d80df087dd3db07fd.jpg', 2, 1, 200.00, 200.00),
(102, 74, 26, 'Beetroot', '9056643f88417a2e2f0ff86ab2644119.jpg', 2, 1, 150.00, 150.00),
(103, 74, 25, 'Chilly', '32a20b9d8ef2f21d80df087dd3db07fd.jpg', 2, 1, 200.00, 200.00),
(104, 75, 23, 'Corn', '73a9ab3a15ddfd50a57fa067455fc99b.jpg', 2, 1, 140.00, 140.00),
(105, 76, 26, 'Beetroot', '9056643f88417a2e2f0ff86ab2644119.jpg', 2, 1, 150.00, 150.00),
(106, 76, 25, 'Chilly', '32a20b9d8ef2f21d80df087dd3db07fd.jpg', 2, 1, 200.00, 200.00),
(107, 76, 24, 'Broccoli', 'c11264d41b23cdc746941311b1e4a49d.jpg', 2, 1, 170.00, 170.00),
(108, 76, 23, 'Corn', '73a9ab3a15ddfd50a57fa067455fc99b.jpg', 2, 1, 140.00, 140.00),
(109, 77, 23, 'Corn', '73a9ab3a15ddfd50a57fa067455fc99b.jpg', 2, 1, 140.00, 140.00),
(110, 77, 24, 'Broccoli', 'c11264d41b23cdc746941311b1e4a49d.jpg', 2, 1, 170.00, 170.00),
(111, 78, 25, 'Chilly', '32a20b9d8ef2f21d80df087dd3db07fd.jpg', 2, 1, 200.00, 200.00),
(112, 79, 25, 'Chilly', '32a20b9d8ef2f21d80df087dd3db07fd.jpg', 2, 1, 200.00, 200.00),
(113, 80, 21, 'Ginger', 'ff22d08c8a0d18255695140f1df8949d.jpg', 2, 1, 220.00, 220.00),
(114, 80, 11, 'Mushroom', '88a9716545ebcd70f067487af1e2686b.jpg', 1, 1, 150.00, 150.00),
(115, 80, 12, 'Mushroom', 'ac121f23fe61b66d2c08822e5bfb7c24.jpg', 2, 1, 399.00, 399.00),
(116, 80, 16, 'Capsicum', '803345d6c502f03bd3c0ee8a9c99a7fb.jpg', 2, 1, 119.00, 119.00),
(117, 81, 16, 'Capsicum', '803345d6c502f03bd3c0ee8a9c99a7fb.jpg', 2, 1, 119.00, 119.00),
(118, 82, 21, 'Ginger', 'ff22d08c8a0d18255695140f1df8949d.jpg', 2, 1, 220.00, 220.00),
(119, 82, 22, 'Cucumber', '70d6f2c2a30ca9066f8021acfabd3713.jpg', 2, 1, 100.00, 100.00),
(120, 82, 24, 'Broccoli', 'c11264d41b23cdc746941311b1e4a49d.jpg', 2, 1, 170.00, 170.00),
(123, 85, 26, 'Beetroot', '9056643f88417a2e2f0ff86ab2644119.jpg', 2, 1, 140.00, 140.00),
(125, 86, 26, 'Beetroot', '9056643f88417a2e2f0ff86ab2644119.jpg', 2, 1, 140.00, 140.00),
(126, 87, 13, 'Carrot', '40218539b57e7ee45a83b6ae7a25ff20.jpg', 2, 1, 149.00, 149.00),
(128, 89, 26, 'Beetroot', '9056643f88417a2e2f0ff86ab2644119.jpg', 2, 1, 140.00, 140.00),
(129, 90, 24, 'Broccoli', 'c11264d41b23cdc746941311b1e4a49d.jpg', 2, 1, 180.00, 180.00),
(130, 91, 23, 'Corn', '73a9ab3a15ddfd50a57fa067455fc99b.jpg', 2, 3, 140.00, 420.00),
(131, 92, 23, 'Corn', '73a9ab3a15ddfd50a57fa067455fc99b.jpg', 2, 3, 140.00, 420.00),
(132, 93, 25, 'Chilly', '32a20b9d8ef2f21d80df087dd3db07fd.jpg', 2, 1, 200.00, 200.00),
(133, 94, 8, 'Tomatoes', '86216febc2c40df4bfc9e5557338bf47.jpg', 1, 1, 55.00, 55.00),
(134, 94, 20, 'Onion', '093ee64a8b95ac7d86fa3f1c1620cafe.jpg', 4, 1, 120.00, 120.00),
(135, 95, 24, 'Broccoli', 'c11264d41b23cdc746941311b1e4a49d.jpg', 2, 1, 170.00, 170.00),
(136, 96, 22, 'Cucumber', '70d6f2c2a30ca9066f8021acfabd3713.jpg', 2, 1, 100.00, 100.00),
(137, 97, 2, 'Carrot', '307093611c273e428a38715e69ce8c70.webp', 1, 1, 109.00, 109.99);

-- --------------------------------------------------------

--
-- Table structure for table `payments`
--

CREATE TABLE `payments` (
  `payment_id` int(11) NOT NULL,
  `order_id` int(11) NOT NULL,
  `payment_method` varchar(50) NOT NULL DEFAULT 'COD',
  `payment_status` enum('Pending','Paid','Failed','Refunded') DEFAULT 'Pending',
  `transaction_id` varchar(100) DEFAULT NULL,
  `amount_paid` decimal(10,2) NOT NULL,
  `payment_date` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `payments`
--

INSERT INTO `payments` (`payment_id`, `order_id`, `payment_method`, `payment_status`, `transaction_id`, `amount_paid`, `payment_date`) VALUES
(18, 13, 'ONLINE', 'Paid', '000DF4X', 255.00, '2025-12-19 17:12:47'),
(19, 14, 'ONLINE', 'Refunded', '000DF88', 55.00, '2025-12-20 13:42:41'),
(20, 15, 'ONLINE', 'Paid', '000DFAT', 55.00, '2025-12-21 02:18:56'),
(21, 16, 'COD', 'Pending', NULL, 0.00, '2025-12-21 02:29:03'),
(23, 18, 'ONLINE', 'Paid', '000DFBZ', 55.00, '2025-12-21 05:58:04'),
(24, 19, 'COD', 'Paid', NULL, 0.00, '2025-12-21 09:39:56'),
(25, 20, 'COD', 'Paid', NULL, 0.00, '2025-12-21 10:48:04'),
(26, 21, 'COD', 'Paid', NULL, 120.00, '2025-12-21 10:50:07'),
(27, 22, 'ONLINE', 'Paid', '000DFIX', 160.00, '2025-12-21 12:39:27'),
(28, 23, 'COD', 'Pending', NULL, 0.00, '2025-12-21 16:24:18'),
(29, 24, 'ONLINE', 'Refunded', '000DFKL', 55.00, '2025-12-21 16:39:25'),
(30, 25, 'ONLINE', 'Refunded', '000DFKM', 80.00, '2025-12-21 16:42:10'),
(31, 26, 'COD', 'Paid', NULL, 55.00, '2025-12-21 16:43:37'),
(32, 27, 'ONLINE', 'Refunded', '000DFKU', 55.00, '2025-12-21 17:09:28'),
(33, 28, 'ONLINE', 'Refunded', '000DFL4', 165.00, '2025-12-21 17:40:43'),
(34, 29, 'ONLINE', 'Paid', '000DFLS', 95.00, '2025-12-21 17:59:37'),
(35, 30, 'COD', 'Pending', NULL, 0.00, '2025-12-21 18:12:45'),
(36, 31, 'ONLINE', 'Refunded', '000DFLZ', 120.00, '2025-12-21 18:14:30'),
(37, 32, 'ONLINE', 'Refunded', '000DFUN', 380.00, '2025-12-22 04:59:40'),
(38, 33, 'COD', '', NULL, 0.00, '2025-12-22 05:29:16'),
(39, 34, 'COD', 'Paid', NULL, 80.00, '2025-12-22 05:35:38'),
(40, 35, 'ONLINE', 'Refunded', '000DFW3', 270.00, '2025-12-22 05:55:56'),
(41, 36, 'ONLINE', 'Paid', '000DFXA', 215.00, '2025-12-22 06:25:33'),
(42, 37, 'ONLINE', 'Refunded', '000DFXI', 95.00, '2025-12-22 06:36:18'),
(43, 38, 'COD', 'Paid', NULL, 120.00, '2025-12-22 15:47:40'),
(44, 39, 'COD', 'Paid', NULL, 150.00, '2025-12-24 04:47:10'),
(45, 40, 'COD', 'Paid', NULL, 150.00, '2025-12-24 04:58:24'),
(46, 41, 'ONLINE', 'Paid', '000DH3A', 200.00, '2025-12-24 14:23:42'),
(47, 42, 'COD', 'Paid', NULL, 340.00, '2025-12-24 14:37:15'),
(48, 52, 'COD', 'Paid', NULL, 160.00, '2025-12-01 04:30:00'),
(49, 53, 'COD', 'Paid', NULL, 215.00, '2025-12-03 05:45:00'),
(50, 54, 'COD', 'Paid', NULL, 320.00, '2025-12-06 04:00:00'),
(51, 55, 'COD', 'Paid', NULL, 275.00, '2025-12-09 08:25:00'),
(52, 56, 'COD', 'Paid', NULL, 320.00, '2025-12-12 10:35:00'),
(53, 57, 'COD', 'Paid', NULL, 275.00, '2025-12-15 06:20:00'),
(54, 58, 'COD', 'Paid', NULL, 400.00, '2025-12-18 12:45:00'),
(55, 59, 'COD', 'Paid', NULL, 330.00, '2025-12-21 05:05:00'),
(56, 60, 'COD', 'Paid', NULL, 320.00, '2025-12-24 09:55:00'),
(57, 61, 'COD', 'Paid', NULL, 330.00, '2025-12-26 13:06:34'),
(58, 62, 'COD', 'Paid', NULL, 550.00, '2025-12-26 13:07:14'),
(59, 63, 'COD', 'Paid', NULL, 600.00, '2025-12-26 13:09:43'),
(60, 64, 'COD', 'Paid', NULL, 600.00, '2025-12-26 13:10:03'),
(61, 65, 'COD', 'Paid', NULL, 670.00, '2025-12-27 07:20:57'),
(62, 66, 'COD', 'Paid', NULL, 320.00, '2025-12-28 08:08:46'),
(64, 68, 'ONLINE', 'Refunded', 'pi_3SjH9rRwvvwKRc8Q0KWCXW2y', 280.00, '2025-12-28 10:25:39'),
(65, 69, 'ONLINE', 'Paid', 'pi_3SjLPJRwvvwKRc8Q18P9PSWa', 500.00, '2025-12-28 14:58:06'),
(66, 70, 'ONLINE', 'Paid', 'pi_3SjWqMRwvvwKRc8Q057c7Svi', 440.00, '2025-12-29 03:10:37'),
(67, 71, 'ONLINE', 'Paid', 'pi_3SjXsVRwvvwKRc8Q0t22sn2u', 150.00, '2025-12-29 04:16:54'),
(68, 72, 'ONLINE', 'Refunded', 'pi_3So0fDRwvvwKRc8Q1epgknLQ', 200.00, '2026-01-10 11:50:07'),
(69, 73, 'ONLINE', 'Refunded', 'pi_3SxRK6RwvvwKRc8Q02EI6l7d', 200.00, '2026-02-05 12:08:18'),
(70, 74, 'COD', 'Paid', NULL, 350.00, '2026-02-05 16:53:34'),
(71, 75, 'ONLINE', 'Paid', 'pi_3SxgUzRwvvwKRc8Q0uk79Tok', 140.00, '2026-02-06 04:20:36'),
(72, 76, 'COD', 'Paid', NULL, 660.00, '2026-02-06 13:00:18'),
(73, 77, 'ONLINE', 'Paid', '000E87A', 310.00, '2026-02-17 01:24:39'),
(74, 78, 'ONLINE', 'Paid', '000E87E', 200.00, '2026-02-17 02:09:58'),
(75, 79, 'COD', 'Pending', NULL, 0.00, '2026-02-17 06:08:18'),
(76, 80, 'ONLINE', 'Paid', 'pi_3T1hTNRwvvwKRc8Q12y9PTiY', 888.00, '2026-02-17 06:09:38'),
(77, 81, 'COD', 'Paid', NULL, 119.00, '2026-02-17 06:45:54'),
(78, 82, 'ONLINE', 'Paid', 'pi_3T1qY6RwvvwKRc8Q1zMugMTD', 490.00, '2026-02-17 15:51:12'),
(79, 83, 'ONLINE', 'Paid', 'pi_3T21QzRwvvwKRc8Q0gDfQ2VN', 150.00, '2026-02-18 03:28:34'),
(80, 84, 'COD', 'Pending', NULL, 0.00, '2026-02-18 06:03:01'),
(81, 85, 'ONLINE', 'Paid', 'pi_3T2X3uRwvvwKRc8Q1IVBk3Is', 140.00, '2026-02-19 13:14:53'),
(82, 86, 'ONLINE', 'Refunded', '000E988', 290.00, '2026-02-19 13:22:33'),
(83, 87, 'ONLINE', 'Refunded', 'pi_3T2ZLCRwvvwKRc8Q12AJAUVK', 149.00, '2026-02-19 15:40:53'),
(85, 89, 'COD', 'Pending', NULL, 0.00, '2026-02-21 04:51:59'),
(86, 90, 'COD', 'Pending', NULL, 0.00, '2026-02-22 14:58:17'),
(87, 91, 'COD', 'Pending', NULL, 0.00, '2026-02-22 15:04:27'),
(88, 92, 'COD', 'Pending', NULL, 0.00, '2026-02-26 14:19:11'),
(89, 93, 'COD', 'Pending', NULL, 0.00, '2026-02-27 01:04:33'),
(90, 94, 'ONLINE', 'Paid', 'pi_3TaTPGRwvvwKRc8Q19nsgJx9', 175.00, '2026-05-24 04:16:46'),
(91, 95, 'ONLINE', 'Paid', 'pi_3TdktMRwvvwKRc8Q1rT0QKkz', 170.00, '2026-06-02 05:33:42'),
(92, 96, 'ONLINE', 'Paid', 'pi_3TeayZRwvvwKRc8Q0N2Fq5QH', 100.00, '2026-06-04 13:10:36'),
(93, 97, 'COD', 'Pending', NULL, 0.00, '2026-06-06 15:16:58');

-- --------------------------------------------------------

--
-- Table structure for table `products`
--

CREATE TABLE `products` (
  `product_id` int(11) NOT NULL,
  `farmer_id` int(11) NOT NULL,
  `name` varchar(100) NOT NULL,
  `category` varchar(50) NOT NULL,
  `price` decimal(10,2) NOT NULL,
  `stock_quantity` int(11) NOT NULL,
  `threshold` int(11) DEFAULT 5,
  `description` text DEFAULT NULL,
  `image` varchar(255) NOT NULL,
  `is_deleted` tinyint(1) DEFAULT 0,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `products`
--

INSERT INTO `products` (`product_id`, `farmer_id`, `name`, `category`, `price`, `stock_quantity`, `threshold`, `description`, `image`, `is_deleted`, `created_at`) VALUES
(2, 1, 'Carrot', 'fruits', 109.99, 29, 5, 'Fresh Carrots', '307093611c273e428a38715e69ce8c70.webp', 0, '2025-12-15 11:32:04'),
(8, 1, 'Tomatoes', 'fruits', 55.00, 16, 20, 'Fresh Organic Tomatoes', '86216febc2c40df4bfc9e5557338bf47.jpg', 0, '2025-12-17 05:37:38'),
(9, 4, 'Potato', 'vegetables', 120.00, 36, 5, 'Fresh local organic Potatoes', 'eaf9b1660a9a20ee074430e0c30fb875.jpg', 0, '2025-12-19 05:27:58'),
(10, 1, 'Cauliflower', 'vegetables', 95.00, 28, 29, 'Fresh Cauliflowers', '4a0a2246dd7f28ad4fe17f87ae5fe884.jpg', 0, '2025-12-21 17:57:31'),
(11, 1, 'Mushroom', 'vegetables', 150.00, 19, 24, 'Fresh Mushrooms', '88a9716545ebcd70f067487af1e2686b.jpg', 0, '2025-12-22 06:29:15'),
(12, 2, 'Mushroom', 'vegetables', 399.00, 19, 5, 'Fresh mushroom home grown', 'ac121f23fe61b66d2c08822e5bfb7c24.jpg', 0, '2025-12-22 16:11:12'),
(13, 2, 'Carrot', 'vegetables', 160.00, 30, 5, 'Fresh Carrots No fertilizers used', '40218539b57e7ee45a83b6ae7a25ff20.jpg', 0, '2025-12-22 16:11:52'),
(14, 2, 'Garlic', 'spices', 349.00, 30, 5, 'Organic Garlic – Pure flavor, naturally grown.', '66b59fcdea7a30bc4026ec69a94c5a0d.jpg', 0, '2025-12-22 16:13:57'),
(15, 2, 'Peas', 'vegetables', 99.00, 100, 5, 'Organic Peas – Fresh, sweet, and naturally grown.', '4d2ee4e7ac33a1c29b59d6c124b4be97.jpg', 0, '2025-12-22 16:15:16'),
(16, 2, 'Capsicum', 'vegetables', 119.00, 28, 5, 'Organic Capsicum – colorful, and naturally grown', '803345d6c502f03bd3c0ee8a9c99a7fb.jpg', 0, '2025-12-22 16:16:31'),
(17, 2, 'Cabbage', 'vegetables', 99.00, 30, 5, 'Organic Cabbage – Fresh and naturally grown.', '4a6a6763a24014edad5367d3aac5cd77.jpg', 0, '2025-12-22 16:17:30'),
(18, 4, 'Bittergourd', 'vegetables', 70.00, 40, 5, 'Fresh BitterGourd', '5d4dfea9f59924a27603445cc48e188e.jpg', 0, '2025-12-22 16:20:30'),
(19, 4, 'Okra', 'vegetables', 80.00, 50, 5, 'Fresh Okra', 'af20dfdcb91bbf3f0b75d672eceb0305.jpg', 0, '2025-12-22 16:20:58'),
(20, 4, 'Onion', 'vegetables', 120.00, 58, 5, 'Fresh Organic Onion', '093ee64a8b95ac7d86fa3f1c1620cafe.jpg', 0, '2025-12-22 16:21:32'),
(21, 2, 'Ginger', 'spices', 300.00, 55, 5, 'Fresh Organic Ginger', 'ff22d08c8a0d18255695140f1df8949d.jpg', 0, '2025-12-22 16:23:29'),
(22, 2, 'Cucumber', 'fruits', 100.00, 47, 5, 'Fresh Organic Cucumber', '70d6f2c2a30ca9066f8021acfabd3713.jpg', 0, '2025-12-22 16:24:35'),
(23, 2, 'Corn', 'fruits', 140.00, 17, 5, 'Organic Corn', '73a9ab3a15ddfd50a57fa067455fc99b.jpg', 1, '2025-12-22 16:25:32'),
(24, 2, 'Broccoli', 'vegetables', 170.00, 45, 5, 'Organic Broccoli', 'c11264d41b23cdc746941311b1e4a49d.jpg', 0, '2025-12-22 16:26:23'),
(25, 2, 'Chilly', 'spices', 200.00, 30, 5, 'Organic Chilly - Spicyyyyyy', '32a20b9d8ef2f21d80df087dd3db07fd.jpg', 1, '2025-12-22 16:27:06'),
(26, 2, 'Beetroot', 'fruits', 144.00, 31, 5, 'Organic Beetroot – Naturally sweet, rich, and a healthy boost for your blood.', '9056643f88417a2e2f0ff86ab2644119.jpg', 1, '2025-12-22 16:28:26'),
(28, 2, 'Corn', 'vegetables', 100.00, 30, 5, 'Fresh Corn', '0ef0cda13eedc14b42e14752ed0106eb.jpg', 0, '2026-02-26 14:21:45');

-- --------------------------------------------------------

--
-- Table structure for table `refunds`
--

CREATE TABLE `refunds` (
  `refund_id` int(11) NOT NULL,
  `order_id` int(11) NOT NULL,
  `payment_id` int(11) NOT NULL,
  `refund_transaction_id` varchar(100) NOT NULL,
  `refund_amount` decimal(10,2) NOT NULL,
  `reason` varchar(255) NOT NULL,
  `refund_date` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `refunds`
--

INSERT INTO `refunds` (`refund_id`, `order_id`, `payment_id`, `refund_transaction_id`, `refund_amount`, `reason`, `refund_date`) VALUES
(2, 14, 19, 'REF-20251221-769C44DC', 49.50, 'Cancelled/Rejected', '2025-12-21 13:10:55'),
(3, 28, 33, 'REF-20251221-82048250', 148.50, 'Cancelled/Rejected', '2025-12-21 17:46:02'),
(4, 31, 36, 'REF-20251221-12CF7ADD', 108.00, 'Cancelled/Rejected', '2025-12-21 18:16:02'),
(5, 32, 37, 'REF-20251222-2DB615E8', 342.00, 'Cancelled/Rejected', '2025-12-22 05:04:34'),
(6, 35, 40, 'REF-20251222-9C783DEE', 243.00, 'Cancelled/Rejected', '2025-12-22 05:58:03'),
(7, 37, 42, 'REF-20251222-3166EFFF', 85.50, 'Cancelled/Rejected', '2025-12-22 06:38:52'),
(8, 68, 64, 'REF-20251228-7BBD31ED', 252.00, 'Cancelled/Rejected', '2025-12-28 10:30:17'),
(9, 72, 68, 'REF-20260110-B974C164', 180.00, 'Cancelled/Rejected', '2026-01-10 11:54:57'),
(10, 73, 69, 'REF-20260205-C9EB766D', 180.00, 'Cancelled/Rejected', '2026-02-05 12:12:16'),
(11, 86, 82, 'REF-20260219-87A0DC50', 261.00, 'Cancelled/Rejected', '2026-02-19 14:00:47'),
(12, 87, 83, 'REF-20260302-C5D17916', 134.10, 'Cancelled/Rejected', '2026-03-02 07:13:45');

--
-- Indexes for dumped tables
--

--
-- Indexes for table `cart`
--
ALTER TABLE `cart`
  ADD PRIMARY KEY (`cart_id`),
  ADD KEY `product_id` (`product_id`),
  ADD KEY `customer_id` (`customer_id`);

--
-- Indexes for table `contactus`
--
ALTER TABLE `contactus`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `customer_registration`
--
ALTER TABLE `customer_registration`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `farmer_registration`
--
ALTER TABLE `farmer_registration`
  ADD PRIMARY KEY (`farmer_id`),
  ADD UNIQUE KEY `Email` (`Email`);

--
-- Indexes for table `orders`
--
ALTER TABLE `orders`
  ADD PRIMARY KEY (`order_id`),
  ADD KEY `customer_id` (`customer_id`);

--
-- Indexes for table `order_items`
--
ALTER TABLE `order_items`
  ADD PRIMARY KEY (`item_id`),
  ADD KEY `order_id` (`order_id`),
  ADD KEY `product_id` (`product_id`),
  ADD KEY `farmer_id` (`farmer_id`);

--
-- Indexes for table `payments`
--
ALTER TABLE `payments`
  ADD PRIMARY KEY (`payment_id`),
  ADD KEY `order_id` (`order_id`);

--
-- Indexes for table `products`
--
ALTER TABLE `products`
  ADD PRIMARY KEY (`product_id`),
  ADD KEY `farmer_id` (`farmer_id`);

--
-- Indexes for table `refunds`
--
ALTER TABLE `refunds`
  ADD PRIMARY KEY (`refund_id`),
  ADD UNIQUE KEY `refund_transaction_id` (`refund_transaction_id`),
  ADD KEY `fk_refund_order` (`order_id`),
  ADD KEY `fk_refund_payment` (`payment_id`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `cart`
--
ALTER TABLE `cart`
  MODIFY `cart_id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=148;

--
-- AUTO_INCREMENT for table `contactus`
--
ALTER TABLE `contactus`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=36;

--
-- AUTO_INCREMENT for table `customer_registration`
--
ALTER TABLE `customer_registration`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=10;

--
-- AUTO_INCREMENT for table `farmer_registration`
--
ALTER TABLE `farmer_registration`
  MODIFY `farmer_id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=5;

--
-- AUTO_INCREMENT for table `orders`
--
ALTER TABLE `orders`
  MODIFY `order_id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=98;

--
-- AUTO_INCREMENT for table `order_items`
--
ALTER TABLE `order_items`
  MODIFY `item_id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=138;

--
-- AUTO_INCREMENT for table `payments`
--
ALTER TABLE `payments`
  MODIFY `payment_id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=94;

--
-- AUTO_INCREMENT for table `products`
--
ALTER TABLE `products`
  MODIFY `product_id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=29;

--
-- AUTO_INCREMENT for table `refunds`
--
ALTER TABLE `refunds`
  MODIFY `refund_id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=13;

--
-- Constraints for dumped tables
--

--
-- Constraints for table `cart`
--
ALTER TABLE `cart`
  ADD CONSTRAINT `cart_ibfk_1` FOREIGN KEY (`product_id`) REFERENCES `products` (`product_id`) ON DELETE CASCADE,
  ADD CONSTRAINT `cart_ibfk_2` FOREIGN KEY (`customer_id`) REFERENCES `customer_registration` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `orders`
--
ALTER TABLE `orders`
  ADD CONSTRAINT `orders_ibfk_1` FOREIGN KEY (`customer_id`) REFERENCES `customer_registration` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `order_items`
--
ALTER TABLE `order_items`
  ADD CONSTRAINT `order_items_ibfk_1` FOREIGN KEY (`order_id`) REFERENCES `orders` (`order_id`) ON DELETE CASCADE,
  ADD CONSTRAINT `order_items_ibfk_2` FOREIGN KEY (`product_id`) REFERENCES `products` (`product_id`),
  ADD CONSTRAINT `order_items_ibfk_3` FOREIGN KEY (`farmer_id`) REFERENCES `farmer_registration` (`farmer_id`);

--
-- Constraints for table `payments`
--
ALTER TABLE `payments`
  ADD CONSTRAINT `payments_ibfk_1` FOREIGN KEY (`order_id`) REFERENCES `orders` (`order_id`) ON DELETE CASCADE;

--
-- Constraints for table `products`
--
ALTER TABLE `products`
  ADD CONSTRAINT `products_ibfk_1` FOREIGN KEY (`farmer_id`) REFERENCES `farmer_registration` (`farmer_id`) ON DELETE CASCADE;

--
-- Constraints for table `refunds`
--
ALTER TABLE `refunds`
  ADD CONSTRAINT `fk_refund_order` FOREIGN KEY (`order_id`) REFERENCES `orders` (`order_id`) ON DELETE CASCADE,
  ADD CONSTRAINT `fk_refund_payment` FOREIGN KEY (`payment_id`) REFERENCES `payments` (`payment_id`) ON DELETE CASCADE;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
