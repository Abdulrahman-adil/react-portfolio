<?php
declare(strict_types=1);

/**
 * Lightweight, concurrency-safe visitor & heart-like counter for Hostinger PHP 8.2.
 * Persists counts in stats-data.json (protected from direct web access via .htaccess).
 */

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store, no-cache, must-revalidate, max-age=0');
header('Pragma: no-cache');

$dataFile = __DIR__ . '/stats-data.json';
$defaultData = [
    'visits' => 205, // Seeded from existing Hostinger analytics count
    'likes'  => 0,
];

$method = $_SERVER['REQUEST_METHOD'] ?? 'GET';
$action = $_GET['action'] ?? '';

if ($method === 'POST' && $action === '') {
    $rawBody = file_get_contents('php://input');
    if (is_string($rawBody) && $rawBody !== '') {
        $decoded = json_decode($rawBody, true);
        if (is_array($decoded) && isset($decoded['action'])) {
            $action = (string) $decoded['action'];
        }
    }
}

$fp = @fopen($dataFile, 'c+');
if ($fp === false) {
    http_response_code(500);
    echo json_encode(['error' => 'Unable to open stats storage']);
    exit;
}

if (!flock($fp, LOCK_EX)) {
    fclose($fp);
    http_response_code(503);
    echo json_encode(['error' => 'Storage busy']);
    exit;
}

$raw = stream_get_contents($fp);
$data = $defaultData;

if (is_string($raw) && trim($raw) !== '') {
    $parsed = json_decode($raw, true);
    if (is_array($parsed)) {
        $data['visits'] = isset($parsed['visits']) ? max(0, (int) $parsed['visits']) : $defaultData['visits'];
        $data['likes']  = isset($parsed['likes']) ? max(0, (int) $parsed['likes']) : $defaultData['likes'];
    }
}

$dirty = false;

if ($method === 'POST') {
    if ($action === 'visit') {
        $data['visits']++;
        $dirty = true;
    } elseif ($action === 'like') {
        $data['likes']++;
        $dirty = true;
    } elseif ($action === 'unlike') {
        $data['likes'] = max(0, $data['likes'] - 1);
        $dirty = true;
    }
}

if ($dirty || trim((string) $raw) === '') {
    rewind($fp);
    ftruncate($fp, 0);
    fwrite($fp, json_encode($data, JSON_PRETTY_PRINT));
    fflush($fp);
}

flock($fp, LOCK_UN);
fclose($fp);

echo json_encode([
    'visits' => $data['visits'],
    'likes'  => $data['likes'],
]);
