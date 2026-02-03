-- 逸锴的留言板 - 数据库初始化脚本
-- MySQL 5.7+ / 8.0+

-- 1. 创建数据库
CREATE DATABASE IF NOT EXISTS ykmaster_message_board
CHARACTER SET utf8mb4
COLLATE utf8mb4_unicode_ci;

USE ykmaster_message_board;

--2. 创建用户表(sequlize会自动创建表)

-- 3. 插入测试数据（可选）
-- INSERT INTO ykmaster_users (username, AvatarUrl) VALUES
-- ('测试用户1', 'http://localhost:9980/public/static/default-avatar.jpg'),
-- ('测试用户2', 'http://localhost:9980/public/static/default-avatar.jpg');

-- INSERT INTO ykmaster_messages (username, content, address, like_count) VALUES
-- ('测试用户1', '这是第一条测试留言', '广东佛山', 0),
-- ('测试用户2', '欢迎来到留言板！', '北京', 5);

-- 查看表结构
SHOW TABLES;
DESC ykmaster_users;
DESC ykmaster_messages;
