<?php

require_once __DIR__ . "/services/GeminiService.php";

$gemini = new GeminiService();

echo nl2br(
    $gemini->ask("Xin chào, bạn là ai?")
);