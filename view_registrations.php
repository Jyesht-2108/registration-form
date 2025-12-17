<?php
/**
 * View All Registrations
 * Simple admin page to view all submitted registrations
 */

error_reporting(E_ALL);
ini_set('display_errors', 1);

// Database configuration
$host = 'localhost';
$dbname = 'registration_db';
$username = 'root';
$password = '';

?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>View Registrations - Admin</title>
    <style>
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }
        
        body {
            font-family: 'Arial', sans-serif;
            background: linear-gradient(135deg, #0A0E1A 0%, #1a1f35 100%);
            color: #fff;
            padding: 20px;
            min-height: 100vh;
        }
        
        .container {
            max-width: 1400px;
            margin: 0 auto;
        }
        
        h1 {
            text-align: center;
            margin-bottom: 30px;
            color: #00FFFF;
            text-shadow: 0 0 20px rgba(0, 255, 255, 0.5);
            font-size: 2.5rem;
        }
        
        .stats {
            display: flex;
            gap: 20px;
            margin-bottom: 30px;
            flex-wrap: wrap;
        }
        
        .stat-card {
            flex: 1;
            min-width: 200px;
            background: rgba(0, 255, 255, 0.1);
            border: 1px solid rgba(0, 255, 255, 0.3);
            border-radius: 10px;
            padding: 20px;
            text-align: center;
        }
        
        .stat-number {
            font-size: 2.5rem;
            font-weight: bold;
            color: #00FFFF;
        }
        
        .stat-label {
            color: #aaa;
            margin-top: 5px;
        }
        
        .table-container {
            background: rgba(10, 14, 26, 0.8);
            border: 1px solid rgba(0, 255, 255, 0.3);
            border-radius: 10px;
            padding: 20px;
            overflow-x: auto;
        }
        
        table {
            width: 100%;
            border-collapse: collapse;
        }
        
        th {
            background: rgba(0, 255, 255, 0.2);
            color: #00FFFF;
            padding: 15px;
            text-align: left;
            font-weight: bold;
            border-bottom: 2px solid #00FFFF;
        }
        
        td {
            padding: 12px 15px;
            border-bottom: 1px solid rgba(0, 255, 255, 0.1);
        }
        
        tr:hover {
            background: rgba(0, 255, 255, 0.05);
        }
        
        .no-data {
            text-align: center;
            padding: 40px;
            color: #aaa;
        }
        
        .error {
            background: rgba(255, 0, 0, 0.1);
            border: 1px solid rgba(255, 0, 0, 0.3);
            border-radius: 10px;
            padding: 20px;
            color: #ff6b6b;
            margin-bottom: 20px;
        }
        
        .back-link {
            display: inline-block;
            margin-bottom: 20px;
            padding: 10px 20px;
            background: linear-gradient(135deg, #00FFFF, #FF00FF);
            color: #000;
            text-decoration: none;
            border-radius: 5px;
            font-weight: bold;
        }
        
        .back-link:hover {
            box-shadow: 0 0 20px rgba(0, 255, 255, 0.5);
        }
        
        .actions {
            display: flex;
            gap: 10px;
            margin-bottom: 20px;
        }
        
        .btn {
            padding: 10px 20px;
            border: 2px solid #00FFFF;
            background: transparent;
            color: #00FFFF;
            border-radius: 5px;
            cursor: pointer;
            text-decoration: none;
            display: inline-block;
        }
        
        .btn:hover {
            background: rgba(0, 255, 255, 0.1);
        }
    </style>
</head>
<body>
    <div class="container">
        <a href="index.html" class="back-link">← Back to Registration Form</a>
        
        <h1>📋 Registration Records</h1>
        
        <?php
        try {
            $conn = new PDO("mysql:host=$host;dbname=$dbname", $username, $password);
            $conn->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
            
            // Get statistics
            $totalStmt = $conn->query("SELECT COUNT(*) as total FROM registrations");
            $total = $totalStmt->fetch(PDO::FETCH_ASSOC)['total'];
            
            $todayStmt = $conn->query("SELECT COUNT(*) as today FROM registrations WHERE DATE(created_at) = CURDATE()");
            $today = $todayStmt->fetch(PDO::FETCH_ASSOC)['today'];
            
            $weekStmt = $conn->query("SELECT COUNT(*) as week FROM registrations WHERE created_at >= DATE_SUB(NOW(), INTERVAL 7 DAY)");
            $week = $weekStmt->fetch(PDO::FETCH_ASSOC)['week'];
            
            echo '<div class="stats">';
            echo '<div class="stat-card">';
            echo '<div class="stat-number">' . $total . '</div>';
            echo '<div class="stat-label">Total Registrations</div>';
            echo '</div>';
            echo '<div class="stat-card">';
            echo '<div class="stat-number">' . $today . '</div>';
            echo '<div class="stat-label">Today</div>';
            echo '</div>';
            echo '<div class="stat-card">';
            echo '<div class="stat-number">' . $week . '</div>';
            echo '<div class="stat-label">This Week</div>';
            echo '</div>';
            echo '</div>';
            
            // Get all registrations
            $stmt = $conn->query("SELECT * FROM registrations ORDER BY created_at DESC");
            $registrations = $stmt->fetchAll(PDO::FETCH_ASSOC);
            
            if (count($registrations) > 0) {
                echo '<div class="actions">';
                echo '<a href="test_connection.php" class="btn">Test Connection</a>';
                echo '<button class="btn" onclick="window.print()">Print Records</button>';
                echo '</div>';
                
                echo '<div class="table-container">';
                echo '<table>';
                echo '<thead>';
                echo '<tr>';
                echo '<th>ID</th>';
                echo '<th>Full Name</th>';
                echo '<th>Email</th>';
                echo '<th>Phone</th>';
                echo '<th>Date of Birth</th>';
                echo '<th>Address</th>';
                echo '<th>Occupation</th>';
                echo '<th>Registered At</th>';
                echo '</tr>';
                echo '</thead>';
                echo '<tbody>';
                
                foreach ($registrations as $row) {
                    echo '<tr>';
                    echo '<td>' . htmlspecialchars($row['id']) . '</td>';
                    echo '<td>' . htmlspecialchars($row['full_name']) . '</td>';
                    echo '<td>' . htmlspecialchars($row['email']) . '</td>';
                    echo '<td>' . htmlspecialchars($row['phone']) . '</td>';
                    echo '<td>' . date('M d, Y', strtotime($row['date_of_birth'])) . '</td>';
                    echo '<td>' . htmlspecialchars($row['address']) . '</td>';
                    echo '<td>' . htmlspecialchars($row['occupation']) . '</td>';
                    echo '<td>' . date('M d, Y H:i', strtotime($row['created_at'])) . '</td>';
                    echo '</tr>';
                }
                
                echo '</tbody>';
                echo '</table>';
                echo '</div>';
            } else {
                echo '<div class="no-data">';
                echo '<h2>No registrations yet</h2>';
                echo '<p>Submit the registration form to see data here.</p>';
                echo '<a href="index.html" class="back-link" style="margin-top: 20px;">Go to Registration Form</a>';
                echo '</div>';
            }
            
        } catch (PDOException $e) {
            echo '<div class="error">';
            echo '<h2>Database Error</h2>';
            echo '<p>' . $e->getMessage() . '</p>';
            echo '<p>Please make sure:</p>';
            echo '<ul>';
            echo '<li>MySQL is running in XAMPP</li>';
            echo '<li>Database "registration_db" exists</li>';
            echo '<li>Run database.sql in phpMyAdmin</li>';
            echo '</ul>';
            echo '<a href="test_connection.php" class="btn" style="margin-top: 20px;">Test Database Connection</a>';
            echo '</div>';
        }
        ?>
    </div>
</body>
</html>
