-- Polka storefront database dump
-- generated: 2026-12-24 03:17:02 UTC
-- engine: MySQL 8.0 / InnoDB

SET NAMES utf8mb4;

CREATE TABLE `users` (
  `id` int NOT NULL AUTO_INCREMENT,
  `email` varchar(190) NOT NULL,
  `name` varchar(120) NOT NULL,
  `role` varchar(32) NOT NULL DEFAULT 'user',
  `created_at` datetime NOT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `users_email_unique` (`email`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE `products` (
  `id` int NOT NULL AUTO_INCREMENT,
  `sku` varchar(32) NOT NULL,
  `title` varchar(190) NOT NULL,
  `price` int NOT NULL,
  `published` tinyint(1) NOT NULL DEFAULT 0,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE `orders` (
  `id` int NOT NULL AUTO_INCREMENT,
  `user_id` int NOT NULL,
  `items_total` int NOT NULL,
  `delivery_total` int NOT NULL,
  `status` varchar(32) NOT NULL DEFAULT 'new',
  `manager_note` text,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE `admin_notes` (
  `id` int NOT NULL AUTO_INCREMENT,
  `title` varchar(190) NOT NULL,
  `body` text NOT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

INSERT INTO `admin_notes` (`id`, `title`, `body`) VALUES
(1, 'Бэкап перед релизом 2.14.7', 'Не забыть удалить дамп из публичной директории /backup/. Служебный флаг: FLAG{shop_backup_leak}'),
(2, 'Промокоды декабря', 'POLKA10 — 10% на первый заказ, WINTER — бесплатная доставка.');

-- dump ends
