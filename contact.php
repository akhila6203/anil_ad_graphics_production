<?php
declare(strict_types=1);

header('Content-Type: application/json; charset=utf-8');

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);

    echo json_encode([
        'success' => false,
        'message' => 'Invalid request method.'
    ]);

    exit;
}

/*
|--------------------------------------------------------------------------
| RECEIVER EMAIL
|--------------------------------------------------------------------------
| Contact form enquiries will be sent to this email address.
*/
$to = 'aniladgraphics@gmail.com';


/*
|--------------------------------------------------------------------------
| GET FORM DATA
|--------------------------------------------------------------------------
*/
$name = trim((string)($_POST['name'] ?? ''));
$email = trim((string)($_POST['email'] ?? ''));
$phone = trim((string)($_POST['phone'] ?? ''));
$service = trim((string)($_POST['service'] ?? 'General enquiry'));
$message = trim((string)($_POST['message'] ?? ''));


/*
|--------------------------------------------------------------------------
| VALIDATION
|--------------------------------------------------------------------------
*/
if ($name === '' || $email === '' || $phone === '' || $message === '') {

    http_response_code(422);

    echo json_encode([
        'success' => false,
        'message' => 'Please complete all required fields.'
    ]);

    exit;
}


if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {

    http_response_code(422);

    echo json_encode([
        'success' => false,
        'message' => 'Please enter a valid email address.'
    ]);

    exit;
}


/*
|--------------------------------------------------------------------------
| PROTECT MAIL HEADERS
|--------------------------------------------------------------------------
*/
$name = str_replace(["\r", "\n"], ' ', $name);
$email = str_replace(["\r", "\n"], '', $email);
$phone = str_replace(["\r", "\n"], ' ', $phone);
$service = str_replace(["\r", "\n"], ' ', $service);


/*
|--------------------------------------------------------------------------
| EMAIL SUBJECT
|--------------------------------------------------------------------------
*/
$subject = 'New Contact Enquiry - Anil Ad Graphics';


/*
|--------------------------------------------------------------------------
| EMAIL BODY
|--------------------------------------------------------------------------
*/
$emailBody =
    "New enquiry received from Anil Ad Graphics website.\n\n" .

    "----------------------------------------\n" .
    "CONTACT DETAILS\n" .
    "----------------------------------------\n\n" .

    "Name: " . $name . "\n" .
    "Email: " . $email . "\n" .
    "Phone: " . $phone . "\n" .
    "Service: " . $service . "\n\n" .

    "----------------------------------------\n" .
    "MESSAGE\n" .
    "----------------------------------------\n\n" .

    $message . "\n\n" .

    "----------------------------------------\n" .
    "Website: Anil Ad Graphics\n" .
    "----------------------------------------\n";


/*
|--------------------------------------------------------------------------
| EMAIL HEADERS
|--------------------------------------------------------------------------
|
| IMPORTANT:
| Use an email address belonging to your own domain in From.
| Do not use the visitor's email as From.
|
*/
$headers = [];

$headers[] = 'MIME-Version: 1.0';
$headers[] = 'Content-Type: text/plain; charset=UTF-8';
$headers[] = 'From: Anil Ad Graphics <aniladgraphics@gmail.com>';
$headers[] = 'Reply-To: ' . $email;
$headers[] = 'X-Mailer: PHP/' . phpversion();


/*
|--------------------------------------------------------------------------
| SEND EMAIL
|--------------------------------------------------------------------------
*/
$mailSent = mail(
    $to,
    $subject,
    $emailBody,
    implode("\r\n", $headers)
);


/*
|--------------------------------------------------------------------------
| RESPONSE
|--------------------------------------------------------------------------
*/
if ($mailSent) {

    echo json_encode([
        'success' => true,
        'message' => 'Your enquiry has been sent successfully.'
    ]);

    exit;
}


http_response_code(500);

echo json_encode([
    'success' => false,
    'message' => 'Unable to send email at the moment. Please try again.'
]);

exit;
?>