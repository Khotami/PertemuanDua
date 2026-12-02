<?php
header("Content-Type: application/json");
require_once "koneksi.php";

$method = $_SERVER['REQUEST_METHOD'];

// 1. READ: Ambil semua data permohonan
if ($method === 'GET') {
    $query = "SELECT * FROM permohonan_ppid ORDER BY id DESC";
    $result = mysqli_query($conn, $query);
    $data = [];
    while ($row = mysqli_fetch_assoc($result)) {
        $data[] = $row;
    }
    echo json_encode($data);
}

// 2. CREATE: Tambah permohonan baru
elseif ($method === 'POST') {
    $input = json_decode(file_get_contents("php://input"), true);
    $kode  = "PPID-" . rand(1000, 9999);
    $nama  = mysqli_real_escape_string($conn, $input['nama_pemohon']);
    $email = mysqli_real_escape_string($conn, $input['email']);
    $kat   = mysqli_real_escape_string($conn, $input['kategori']);
    $rinci = mysqli_real_escape_string($conn, $input['rincian_informasi']);

    $query = "INSERT INTO permohonan_ppid (kode_tiket, nama_pemohon, email, kategori, rincian_informasi) 
              VALUES ('$kode', '$nama', '$email', '$kat', '$rinci')";
    
    if (mysqli_query($conn, $query)) {
        echo json_encode(["status" => "success", "message" => "Permohonan berhasil diajukan"]);
    } else {
        http_response_code(500);
        echo json_encode(["status" => "error", "message" => mysqli_error($conn)]);
    }
}

// 3. UPDATE: Edit rincian permohonan
elseif ($method === 'PUT') {
    $input = json_decode(file_get_contents("php://input"), true);
    $id    = (int)$input['id'];
    $nama  = mysqli_real_escape_string($conn, $input['nama_pemohon']);
    $email = mysqli_real_escape_string($conn, $input['email']);
    $kat   = mysqli_real_escape_string($conn, $input['kategori']);
    $rinci = mysqli_real_escape_string($conn, $input['rincian_informasi']);

    $query = "UPDATE permohonan_ppid 
              SET nama_pemohon='$nama', email='$email', kategori='$kat', rincian_informasi='$rinci' 
              WHERE id=$id";

    if (mysqli_query($conn, $query)) {
        echo json_encode(["status" => "success", "message" => "Permohonan berhasil diperbarui"]);
    } else {
        http_response_code(500);
        echo json_encode(["status" => "error", "message" => mysqli_error($conn)]);
    }
}

// 4. DELETE: Hapus/Batalkan permohonan
elseif ($method === 'DELETE') {
    $id = (int)$_GET['id'];
    $query = "DELETE FROM permohonan_ppid WHERE id=$id";

    if (mysqli_query($conn, $query)) {
        echo json_encode(["status" => "success", "message" => "Permohonan dibatalkan"]);
    } else {
        http_response_code(500);
        echo json_encode(["status" => "error", "message" => mysqli_error($conn)]);
    }
}
?>