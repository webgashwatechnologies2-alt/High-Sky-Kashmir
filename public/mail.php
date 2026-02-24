<?php
// Note: If using an older version of PHPMailer, these paths might need adjustment
require 'PHPMailer/PHPMailerAutoload.php'; 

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

    $name = isset($data['name']) ? $data['name'] : 'N/A';
    $email = isset($data['email']) ? $data['email'] : 'N/A';
    $phone = isset($data['phone']) ? $data['phone'] : 'N/A';
    $city = isset($data['city']) ? $data['city'] : 'N/A';
    $destination = isset($data['destination']) ? $data['destination'] : 'N/A';
    $formType = isset($data['formType']) ? $data['formType'] : 'General Enquiry';

    // ---------------------------------------------------------
    // ATTEMPT 1: SMTP CONFIGURATION
    // ---------------------------------------------------------
    $mail = new PHPMailer;
    
    // Enable debug buffering
    $mail->SMTPDebug = 2; // Debug level 2 (Client and Server)
    $mail->Debugoutput = function($str, $level) {
        // Do nothing here, we treat output buffering wrapper instead
    };

    // Common Settings
    $mail->setFrom('info@highskyholiday.in', 'Highsky Holiday Website');
    $mail->addAddress('info@highskyholiday.in');
    
    // Validate Reply-To
    if (filter_var($email, FILTER_VALIDATE_EMAIL)) {
        $mail->addReplyTo($email, $name);
    }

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

    // SMTP Settings
    $mail->isSMTP();
    $mail->Host       = 'mail.highskyholiday.in';
    $mail->SMTPAuth   = true;
    $mail->Username   = 'info@highskyholiday.in';
    $mail->Password   = 'Highsky@2026';
    $mail->SMTPSecure = 'ssl'; 
    $mail->Port       = 465;
    
    // Loose SSL Options for Shared Hosting
    $mail->SMTPOptions = array(
        'ssl' => array(
            'verify_peer' => false,
            'verify_peer_name' => false,
            'allow_self_signed' => true
        )
    );

    // Capture Debug Output
    ob_start();
    $smtpSuccess = $mail->send();
    $smtpDebugLog = ob_get_clean();

    if($smtpSuccess) {
        echo json_encode(["status" => "success", "message" => "Enquiry sent successfully (SMTP)"]);
    } else {
        // ---------------------------------------------------------
        // ATTEMPT 2: FALLBACK TO NATIVE MAIL()
        // ---------------------------------------------------------
        $smtpError = $mail->ErrorInfo;
        
        // Reset mailer for fallback
        // We create a new instance or just switch mode? 
        // Safer to reset heavily or switch method
        $mail->isMail(); // Swtiches to PHP mail()
        
        // Try sending again
        ob_start();
        $fallbackSuccess = $mail->send();
        $fallbackDebugLog = ob_get_clean();

        if ($fallbackSuccess) {
             echo json_encode(["status" => "success", "message" => "Enquiry sent successfully (Fallback)"]);
        } else {
             // Both Failed
             $finalError = "SMTP Error: " . $smtpError . ". Native Mail Error: " . $mail->ErrorInfo;
             
             // Sanitize log for JSON
             $debugInfo = "SMTP LOG: " . $smtpDebugLog . "\nFALLBACK LOG: " . $fallbackDebugLog;
             
             echo json_encode([
                 "status" => "error", 
                 "message" => "Failed to send email via both SMTP and Fallback.",
                 "debug_message" => $finalError,
                 "full_log" => $debugInfo
             ]);
        }
    }
} else {
    echo json_encode(["status" => "error", "message" => "Invalid request method"]);
}
?>
