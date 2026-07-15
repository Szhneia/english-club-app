-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Generation Time: Jul 15, 2026 at 04:56 PM
-- Server version: 10.4.32-MariaDB
-- PHP Version: 8.1.25

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `db_english_club`
--

-- --------------------------------------------------------

--
-- Table structure for table `articles`
--

CREATE TABLE `articles` (
  `id` int(11) NOT NULL,
  `title` varchar(255) NOT NULL,
  `content` text NOT NULL,
  `author` varchar(100) NOT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `articles`
--

INSERT INTO `articles` (`id`, `title`, `content`, `author`, `created_at`) VALUES
(5, 'Common English Greetings', 'Greetings are the first step to starting a conversation in English. Common greetings include \"Good morning,\" \"Good afternoon,\" \"Good evening,\" \"Hello,\" \"Hi, how are you?\" and \"Nice to meet you.\" Use formal greetings when speaking with teachers or professionals, and casual greetings when talking with friends.', 'Emily Carter', '2026-07-12 09:03:59'),
(6, 'Common Mistakes in English', 'Many English learners make similar mistakes. For example, say \"She goes to school every day\" instead of \"She go to school every day,\" \"I agree\" instead of \"I am agree,\" and \"He doesn\'t like coffee\" instead of \"He don\'t like coffee.\" Learning from these common mistakes will help improve your grammar.', 'Ryan Mitchell', '2026-07-12 09:08:14'),
(7, 'Daily English Expressions', 'Using common English expressions every day can improve your communication skills. Try saying \"How\'s it going?\", \"I\'m doing great,\" \"Could you help me?\", \"Thank you so much,\" \"You\'re welcome,\" and \"Have a nice day!\" to sound more natural in conversations.', 'Sophia Bennett', '2026-07-12 09:08:43'),
(8, 'Tips to Improve Your English', 'Improving your English takes consistent practice. Read English articles every day, watch movies with English subtitles, learn five new words daily, practice speaking with friends, and don\'t be afraid to make mistakes because every mistake is an opportunity to learn.', 'Daniel Walker', '2026-07-12 09:09:13'),
(9, 'Difference Between \"In Time\" and \"On Time\"', 'Although \"in time\" and \"on time\" look similar, they have different meanings. \"On time\" means something happens exactly as scheduled, while \"in time\" means something happens before it is too late. For example, \"The meeting started on time,\" but \"We arrived just in time to catch the train.\" Understanding this difference will help you use both expressions correctly.', 'Olivia Harris', '2026-07-12 09:09:43'),
(11, 'Expand Your Vocabulary', 'Learning new vocabulary every day helps you communicate more confidently in English. Try to learn at least five new words daily, understand their meanings, and use them in simple sentences. Reviewing these words regularly will help you remember them for a longer time. Yes right', 'Ethan Brooks', '2026-07-15 12:26:55');

-- --------------------------------------------------------

--
-- Table structure for table `comments`
--

CREATE TABLE `comments` (
  `id` int(11) NOT NULL,
  `article_id` int(11) NOT NULL,
  `commenter_name` varchar(100) NOT NULL,
  `comment_text` text NOT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Table structure for table `events`
--

CREATE TABLE `events` (
  `id` int(11) NOT NULL,
  `event_name` varchar(255) NOT NULL,
  `event_date` date NOT NULL,
  `location` varchar(255) NOT NULL,
  `description` text DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Indexes for dumped tables
--

--
-- Indexes for table `articles`
--
ALTER TABLE `articles`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `comments`
--
ALTER TABLE `comments`
  ADD PRIMARY KEY (`id`),
  ADD KEY `article_id` (`article_id`);

--
-- Indexes for table `events`
--
ALTER TABLE `events`
  ADD PRIMARY KEY (`id`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `articles`
--
ALTER TABLE `articles`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=13;

--
-- AUTO_INCREMENT for table `comments`
--
ALTER TABLE `comments`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;

--
-- AUTO_INCREMENT for table `events`
--
ALTER TABLE `events`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;

--
-- Constraints for dumped tables
--

--
-- Constraints for table `comments`
--
ALTER TABLE `comments`
  ADD CONSTRAINT `comments_ibfk_1` FOREIGN KEY (`article_id`) REFERENCES `articles` (`id`) ON DELETE CASCADE;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
