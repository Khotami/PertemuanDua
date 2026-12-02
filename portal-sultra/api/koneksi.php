<?php
$host = "localhost";
$user = "root";
$pass = ""; 
$db   = "db_portal_sultra";

$conn = mysqli_connect($host, $user, $pass, $db);

if (!$conn) {
    http_response_code(500);
    echo json_encode(["message" => "Koneksi database gagal: " . mysqli_connect_error()]);
    exit;
}
?>

