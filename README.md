Exam Seating Arrangement System

A secure and efficient web application built with Node.js, Express, and MySQL to automate the process of generating seating arrangements for examinations. This tool is designed for educational institutions to streamline the complex task of assigning students to rooms and seats, saving time and reducing manual errors.

About This Project

This project is a complete refactor of an earlier personal project. The original version was functional but lacked modern security practices and a robust database structure. I undertook this refactoring initiative to prepare for interviews and to showcase my ability to write clean, secure, and professional-grade code.

Key improvements include:

Enhanced Security: Implemented password hashing (bcrypt) and session management (express-session) to protect user data and prevent unauthorized access. All database queries are now parameterized to prevent SQL injection vulnerabilities.

Robust Database Design: Migrated from a fragile system that created tables on-the-fly to a static, relational schema (schema.sql) that ensures data integrity with foreign keys and proper relationships.

Improved Code Quality: Refactored the entire backend logic for better readability, maintainability, and separation of concerns.

Features

Secure Admin Authentication: A dedicated login system for administrators.

Class and Strength Management: Full CRUD (Create, Read, Update, Delete) functionality for managing classes and their student counts.

Room and Capacity Management: Full CRUD functionality for examination rooms, including defining rows and benches.

Dynamic Class Assignment: A user-friendly interface to assign multiple classes to specific examination rooms.

Automated Seating Generation: A sophisticated algorithm that logically arranges students from different classes within a room to prevent cheating and optimize space.

Printable Arrangement View: A clean, grid-based view of the final seating plan that can be easily printed.

Technologies Used

Backend: Node.js, Express.js

Frontend: EJS (Embedded JavaScript), HTML, CSS, jQuery

Database: MySQL

Authentication: bcrypt for password hashing, express-session for session management.

Database Schema

The application uses a relational database structure to ensure data integrity. The schema is defined in the schema.sql file and includes the following tables:

admins: Stores hashed credentials for system administrators.

classes: Contains a list of all classes and their total strength.

rooms: Defines the physical examination rooms and their capacity.

room_class_assignment: A mapping table that links classes to the rooms they are assigned to.

seating_arrangements: Stores the final, generated seating plan for each student in each room.

Setup and Installation

To run this project locally, follow these steps:

Prerequisites:

Node.js and npm installed.

MySQL server (e.g., via XAMPP, MAMP, or a standalone installation).

Clone the Repository:

git clone https://github.com/rohit-bachhav/exam-seating-arrangement-nodejs.git
cd your-repository-name

Install Dependencies:

npm install

Set Up the Database:

Start your MySQL server.

Using a MySQL client (like phpMyAdmin or the command line), execute the script in the schema.sql file. This will create the db database and all the required tables.

Important: You must create an initial admin user manually to log in for the first time. Run the following SQL command, replacing 'admin' and 'your_secure_password' as needed.

-- The password here is 'admin123'. You should change it.
INSERT INTO `admins` (`username`, `password`) VALUES ('admin', '$2b$10$f/3p9bQ5.y.xJ/c8c3Y7n.j9U.D0B7x.eP9R7/uI7I6.bK6C9F/uS');

Configure Environment Variables:

Create a file named .env in the root of the project.

Copy the contents of .env.example into it and fill in your database credentials and a session secret.

DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=db
SESSION_SECRET=your_super_secret_session_key

Start the Server:

npm start

The application will be running at http://localhost:3000.
