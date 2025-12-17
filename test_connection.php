<?php
/**
 * Database Connection Test Script
 * Use this to verify your XAMPP and database setup is working correctly
 */

// Display all errors for testing
error_reporting(E_ALL);
ini_set('display_errors', 1);

echo "<h1>XAMPP & Database Connection Test</h1>";
echo "<hr>";

// Test 1: PHP Version
echo "<h2>✓ Test 1: PHP Version</h2>";
echo "PHP Version: " . phpversion() . "<br>";
echo "Status: <strong style='color: green;'>PHP is working!</strong><br><br>";

// Test 2: MySQL Extension
echo "<h2>✓ Test 2: MySQL Extension</h2>";
if (extension_loaded('pdo_mysql')) {
    echo "PDO MySQL Extension: <strong style='color: green;'>Loaded</strong><br><br>";
} else {
    echo "PDO MySQL Extension: <strong style='color: red;'>NOT Loaded</strong><br>";
    echo "Please enable PDO MySQL in php.ini<br><br>";
    exit;
}

// Test 3: Database Connection
echo "<h2>✓ Test 3: Database Connection</h2>";

$host = 'localhost';
$dbname = 'registration_db';
$username = 'root';
$password = '';

try {
    $conn = new PDO("mysql:host=$host;dbname=$dbname", $username, $password);
    $conn->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
    echo "Database Connection: <strong style='color: green;'>SUCCESS!</strong><br>";
    echo "Connected to database: <strong>$dbname</strong><br><br>";
    
    // Test 4: Check if table exists
    echo "<h2>✓ Test 4: Table Check</h2>";
    $stmt = $conn->query("SHOW TABLES LIKE 'registrations'");
    if ($stmt->rowCount() > 0) {
        echo "Table 'registrations': <strong style='color: green;'>EXISTS</strong><br>";
        
        // Count records
        $countStmt = $conn->query("SELECT COUNT(*) as total FROM registrations");
        $count = $countStmt->fetch(PDO::FETCH_ASSOC);
        echo "Total registrations: <strong>" . $count['total'] . "</strong><br><br>";
        
        // Show table structure
        echo "<h2>✓ Test 5: Table Structure</h2>";
        $structStmt = $conn->query("DESCRIBE registrations");
        echo "<table border='1' cellpadding='5' cellspacing='0' style='border-collapse: collapse;'>";
        echo "<tr style='background: #f0f0f0;'><th>Field</th><th>Type</th><th>Null</th><th>Key</th></tr>";
        while ($row = $structStmt->fetch(PDO::FETCH_ASSOC)) {
            echo "<tr>";
            echo "<td>" . $row['Field'] . "</td>";
            echo "<td>" . $row['Type'] . "</td>";
            echo "<td>" . $row['Null'] . "</td>";
            echo "<td>" . $row['Key'] . "</td>";
            echo "</tr>";
        }
        echo "</table><br>";
        
        echo "<h2 style='color: green;'>✓ ALL TESTS PASSED!</h2>";
        echo "<p>Your XAMPP setup is working correctly. You can now use the registration form.</p>";
        echo "<p><a href='index.html' style='background: #00FFFF; color: #000; padding: 10px 20px; text-decoration: none; border-radius: 5px;'>Go to Registration Form</a></p>";
        
    } else {
        echo "Table 'registrations': <strong style='color: red;'>NOT FOUND</strong><br>";
        echo "<p style='color: red;'>Please run the database.sql file in phpMyAdmin to create the table.</p>";
    }
    
} catch (PDOException $e) {
    echo "Database Connection: <strong style='color: red;'>FAILED</strong><br>";
    echo "Error: " . $e->getMessage() . "<br><br>";
    
    if (strpos($e->getMessage(), 'Unknown database') !== false) {
        echo "<p style='color: red;'><strong>Database 'registration_db' does not exist!</strong></p>";
        echo "<p>Please follow these steps:</p>";
        echo "<ol>";
        echo "<li>Open phpMyAdmin: <a href='http://localhost/phpmyadmin' target='_blank'>http://localhost/phpmyadmin</a></li>";
        echo "<li>Click on 'SQL' tab</li>";
        echo "<li>Copy and paste the contents of 'database.sql' file</li>";
        echo "<li>Click 'Go' to execute</li>";
        echo "<li>Refresh this page</li>";
        echo "</ol>";
    } else {
        echo "<p style='color: red;'>Make sure MySQL is running in XAMPP Control Panel.</p>";
    }
}

echo "<hr>";
echo "<p><small>Test completed at: " . date('Y-m-d H:i:s') . "</small></p>";
?>
