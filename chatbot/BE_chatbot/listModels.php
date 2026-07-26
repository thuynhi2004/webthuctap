<?php

require_once __DIR__ . "/config/GeminiConfig.php";

$url = "https://generativelanguage.googleapis.com/v1beta/models?key=" . GeminiConfig::API_KEY;

$ch = curl_init($url);

curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);

$response = curl_exec($ch);

curl_close($ch);

echo "<pre>";
echo $response;
echo "</pre>";