<?php
use PHPMailer\PHPMailer\PHPMailer;
use PHPMailer\PHPMailer\Exception;

// Note: If using an older version of PHPMailer, these paths might need adjustment
require '../PHPMailer/PHPMailerAutoload.php'; 

header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: POST");
header("Access-Control-Allow-Headers: Content-Type");

if ($_SERVER["REQUEST_METHOD"] == "POST") {
    // Get JSON data
    $json = file_get_contents('php://input');
    $data = json_decode($json, true);

    if (!$data) {
        echo json_encode(["status" => "error", "message" => "Invalid form data"]);
        exit;
    }

    $name = $data['name'];
    $email = $data['email'];
    $phone = $data['phone'];
    $city = $data['city'];
    $destination = $data['destination'];
    $formType = isset($data['formType']) ? $data['formType'] : 'General Enquiry';

    $mail = new PHPMailer;

    try {
        // Server settings
        $mail->isSMTP();
        $mail->Host       = 'mail.highskyholiday.in';
        $mail->SMTPAuth   = true;
        $mail->Username   = 'info@highskyholiday.in';
        $mail->Password   = 'Bl+:OS?2c';
        $mail->SMTPSecure = 'tls'; // or 'ssl' if needed
        $mail->Port       = 587; // or 465 for ssl

        // Recipients
        $mail->setFrom('info@highskyholiday.in', 'Highsky Holiday Website');
        $mail->addAddress('info@highskyholiday.in');
        $mail->addReplyTo($email, $name);

        // Content
        $mail->isHTML(true);
        $mail->Subject = "New Travel Enquiry from $name ($formType)";
        
        $body = "<h2>New Website Enquiry</h2>";
        $body .= "<p><strong>Form Type:</strong> $formType</p>";
        $body .= "<p><strong>Name:</strong> $name</p>";
        $body .= "<p><strong>Email:</strong> $email</p>";
        $body .= "<p><strong>Phone:</strong> $phone</p>";
        $body .= "<p><strong>City:</strong> $city</p>";
        $body .= "<p><strong>Destination:</strong> $destination</p>";
        
        $mail->Body = $body;

        if($mail->send()) {
            echo json_encode(["status" => "success", "message" => "Enquiry sent successfully"]);
        } else {
            echo json_encode(["status" => "error", "message" => "Mailer Error: " . $mail->ErrorInfo]);
        }
    } catch (Exception $e) {
        echo json_encode(["status" => "error", "message" => "Message could not be sent. Mailer Error: {$mail->ErrorInfo}"]);
    }
} else {
    echo json_encode(["status" => "error", "message" => "Invalid request method"]);
}
?>
