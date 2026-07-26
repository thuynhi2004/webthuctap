<?php

require_once __DIR__ . "/../config/GeminiConfig.php";

class GeminiService
{
    private $apiKey;
    private $model = "gemini-flash-latest";

    public function __construct()
    {
        $this->apiKey = GeminiConfig::API_KEY;
    }

    public function ask($prompt)
    {
        $url =
            "https://generativelanguage.googleapis.com/v1beta/models/" .
            $this->model .
            ":generateContent?key=" .
            $this->apiKey;

        $body = [
            "contents" => [
                [
                    "parts" => [
                        [
                            "text" => $prompt
                        ]
                    ]
                ]
            ]
        ];

        $ch = curl_init($url);

        curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
        curl_setopt($ch, CURLOPT_POST, true);
        curl_setopt($ch, CURLOPT_HTTPHEADER, [
            "Content-Type: application/json"
        ]);
        curl_setopt($ch, CURLOPT_POSTFIELDS, json_encode($body));

        $response = curl_exec($ch);

        if ($response === false) {
            return "Lỗi cURL: " . curl_error($ch);
        }

        curl_close($ch);

        $result = json_decode($response, true);

        // Nếu Google trả lỗi thì hiện luôn
        if(isset($result["error"])){
            error_log(print_r($result["error"], true));
            return false;
        }

        return $result["candidates"][0]["content"]["parts"][0]["text"] ?? "Không có phản hồi.";
    }
}