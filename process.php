<?php
// Enable error reporting for development
error_reporting(E_ALL);
ini_set('display_errors', 1);

// Set header for JSON response
header('Content-Type: application/json');

// Database configuration
$host = 'localhost';
$dbname = 'registration_db';
$username = 'root';  // Default XAMPP username
$password = '';      // Default XAMPP password (empty)

// Response array
$response = array();

try {
    // Check if request is POST
    if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
        throw new Exception('Invalid request method');
    }
    
    // Get and sanitize form data
    $fullName = isset($_POST['fullName']) ? trim($_POST['fullName']) : '';
    $email = isset($_POST['email']) ? trim($_POST['email']) : '';
    $phone = isset($_POST['phone']) ? trim($_POST['phone']) : '';
    $dateOfBirth = isset($_POST['dateOfBirth']) ? trim($_POST['dateOfBirth']) : '';
    $address = isset($_POST['address']) ? trim($_POST['address']) : '';
    $occupation = isset($_POST['occupation']) ? trim($_POST['occupation']) : '';
    
    // Server-side validation
    $errors = array();
    
    if (empty($fullName)) {
        $errors[] = 'Full name is required';
    } elseif (strlen($fullName) < 2) {
        $errors[] = 'Name must be at least 2 characters';
    }
    
    if (empty($email)) {
        $errors[] = 'Email is required';
    } elseif (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
        $errors[] = 'Invalid email format';
    }
    
    if (empty($phone)) {
        $errors[] = 'Phone number is required';
    } elseif (!preg_match('/^[\d\s\-+()]{10,}$/', $phone)) {
        $errors[] = 'Invalid phone number format';
    }
    
    if (empty($dateOfBirth)) {
        $errors[] = 'Date of birth is required';
    }
    
    if (empty($address)) {
        $errors[] = 'Address is required';
    }
    
    if (empty($occupation)) {
        $errors[] = 'Occupation is required';
    }
    
    // If there are validation errors, return them
    if (!empty($errors)) {
        $response['success'] = false;
        $response['message'] = implode(', ', $errors);
        echo json_encode($response);
        exit;
    }
    
    // Create database connection
    $conn = new PDO("mysql:host=$host;dbname=$dbname", $username, $password);
    $conn->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
    
    // Prepare SQL statement
    $sql = "INSERT INTO registrations (full_name, email, phone, date_of_birth, address, occupation, created_at) 
            VALUES (:fullName, :email, :phone, :dateOfBirth, :address, :occupation, NOW())";
    
    $stmt = $conn->prepare($sql);
    
    // Bind parameters
    $stmt->bindParam(':fullName', $fullName);
    $stmt->bindParam(':email', $email);
    $stmt->bindParam(':phone', $phone);
    $stmt->bindParam(':dateOfBirth', $dateOfBirth);
    $stmt->bindParam(':address', $address);
    $stmt->bindParam(':occupation', $occupation);
    
    // Execute the statement
    if ($stmt->execute()) {
        $response['success'] = true;
        $response['message'] = 'Registration successful';
        $response['id'] = $conn->lastInsertId();
    } else {
        throw new Exception('Failed to insert data');
    }
    
} catch (PDOException $e) {
    $response['success'] = false;
    $response['message'] = 'Database error: ' . $e->getMessage();
} catch (Exception $e) {
    $response['success'] = false;
    $response['message'] = $e->getMessage();
}

// Return JSON response
echo json_encode($response);
?>
