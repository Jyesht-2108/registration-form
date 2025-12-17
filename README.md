# Futuristic Registration Form

A modern registration form with particle effects, neon styling, and complete validation. Built with HTML, CSS, JavaScript, jQuery, and PHP.

## Technologies

- HTML5 & CSS3
- JavaScript & jQuery 3.7.1
- PHP
- MySQL
- XAMPP

## Setup Instructions

### 1. Install XAMPP
Download and install XAMPP from [https://www.apachefriends.org/](https://www.apachefriends.org/)

### 2. Copy Files
Copy this project folder to `C:\xampp\htdocs\registration-form\`

### 3. Setup Database
1. Start Apache and MySQL in XAMPP Control Panel
2. Open [http://localhost/phpmyadmin](http://localhost/phpmyadmin)
3. Click "SQL" tab
4. Copy and paste contents of `database.sql`
5. Click "Go"

### 4. Run Application
Open [http://localhost/registration-form/](http://localhost/registration-form/)

## Features

- Animated particle background
- Real-time form validation
- AJAX submission
- Responsive design
- Admin dashboard to view submissions

## Files

- `index.html` - Main registration form
- `styles.css` - All styling and animations
- `script.js` - JavaScript, jQuery, and particle effects
- `process.php` - Backend form processing
- `database.sql` - Database setup
- `view_registrations.php` - Admin page to view submissions
- `test_connection.php` - Test database connection

## Usage

1. Fill in all form fields
2. Submit the form
3. View submissions at [http://localhost/registration-form/view_registrations.php](http://localhost/registration-form/view_registrations.php)

## Database

- Database: `registration_db`
- Table: `registrations`
- Default username: `root`
- Default password: (empty)

## Troubleshooting

- Make sure Apache and MySQL are running in XAMPP
- Run `test_connection.php` to verify setup
- Check browser console (F12) for errors
