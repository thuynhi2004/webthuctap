<?php
require_once __DIR__ . "/../../../backend-tnc/config/Database.php";
require_once __DIR__ . "/../services/GeminiService.php";

class Chatbot
{
    private $conn;
    private $gemini;

    public function __construct()
    {
        $database = new Database();
        $this->conn = $database->connect();
        $this->gemini = new GeminiService();
    }

    //không cho Gemini bịa thông tin
    private function askGemini($question, $context)
    {
        $prompt = "
    Bạn là chatbot tư vấn của Viettel SME.

    Chỉ được trả lời dựa trên dữ liệu dưới đây.

    Nếu dữ liệu không có thì nói rằng chưa có thông tin.

    ======================
    DỮ LIỆU
    ======================

    $context

    ======================
    CÂU HỎI
    ======================

    $question

    Hãy trả lời bằng tiếng Việt, ngắn gọn, thân thiện.
    ";

        return $this->gemini->ask($prompt);
    }

    private function aiBusyResponse()
    {
        return [
            "reply" => "🤖 Hệ thống AI hiện đang quá tải. Vui lòng thử lại trong giây lát.",
            "action" => "none"
        ];
    }

    // Chuẩn hóa chuỗi tiếng Việt
    private function normalizeText($text)
    {
        $text = mb_strtolower($text, "UTF-8");

        $map = [

            'à'=>'a','á'=>'a','ạ'=>'a','ả'=>'a','ã'=>'a',
            'â'=>'a','ầ'=>'a','ấ'=>'a','ậ'=>'a','ẩ'=>'a','ẫ'=>'a',
            'ă'=>'a','ằ'=>'a','ắ'=>'a','ặ'=>'a','ẳ'=>'a','ẵ'=>'a',

            'è'=>'e','é'=>'e','ẹ'=>'e','ẻ'=>'e','ẽ'=>'e',
            'ê'=>'e','ề'=>'e','ế'=>'e','ệ'=>'e','ể'=>'e','ễ'=>'e',

            'ì'=>'i','í'=>'i','ị'=>'i','ỉ'=>'i','ĩ'=>'i',

            'ò'=>'o','ó'=>'o','ọ'=>'o','ỏ'=>'o','õ'=>'o',
            'ô'=>'o','ồ'=>'o','ố'=>'o','ộ'=>'o','ổ'=>'o','ỗ'=>'o',
            'ơ'=>'o','ờ'=>'o','ớ'=>'o','ợ'=>'o','ở'=>'o','ỡ'=>'o',

            'ù'=>'u','ú'=>'u','ụ'=>'u','ủ'=>'u','ũ'=>'u',
            'ư'=>'u','ừ'=>'u','ứ'=>'u','ự'=>'u','ử'=>'u','ữ'=>'u',

            'ỳ'=>'y','ý'=>'y','ỵ'=>'y','ỷ'=>'y','ỹ'=>'y',

            'đ'=>'d'
        ];

        $text = strtr($text, $map);

        $text = preg_replace('/[^a-z0-9 ]/', ' ', $text);

        $text = preg_replace('/\s+/', ' ', $text);

        return trim($text);
    }

    // Tách từ
    private function tokenize($text)
    {
        return explode(" ", $this->normalizeText($text));
    }

    // Tính độ giống nhau
    private function similarity($question, $document)
    {
        $questionWords = $this->tokenize($question);

        $documentWords = $this->tokenize($document);

        $score = 0;

        foreach ($questionWords as $word)
        {
            if(strlen($word) < 2)
            {
                continue;
            }

            if(in_array($word, $documentWords))
            {
                $score++;
            }
        }

        similar_text(
            $this->normalizeText($question),
            $this->normalizeText($document),
            $percent
        );

        return $score + ($percent / 100);
    }

    // Lấy danh sách tất cả sản phẩm
    private function getProducts()
    {
        $sql = "
            SELECT
                p.*,
                c.name AS category_name
            FROM products p
            LEFT JOIN categories c
            ON p.category_id = c.id
        ";

        $stmt = $this->conn->query($sql);

        return $stmt->fetchAll(PDO::FETCH_ASSOC);
    }

    // Lấy danh sách tất cả gói dịch vụ
    private function getPackages()
    {
        $sql = "
            SELECT
                pp.*,
                p.name AS product_name
            FROM product_packages pp
            INNER JOIN products p
            ON pp.product_id = p.id
        ";

        $stmt = $this->conn->query($sql);

        return $stmt->fetchAll(PDO::FETCH_ASSOC);
    }

    // Lấy các gói của đúng một sản phẩm.
    private function getPackagesByProduct($productId)
    {
        $stmt = $this->conn->prepare("
            SELECT *
            FROM product_packages
            WHERE product_id = ?
            ORDER BY total_price ASC
        ");

        $stmt->execute([$productId]);

        return $stmt->fetchAll(PDO::FETCH_ASSOC);
    }

    //lấy từ khóa của sản phẩm
    private function getProductKeywords($product)
    {
        $keywords = [];

        // Tên sản phẩm
        $keywords[] = $product["name"];

        // Tên ngắn (trước dấu -)
        $name = explode("-", $product["name"]);
        $keywords[] = trim($name[0]);

        // slug
        if(!empty($product["slug"])){
            $keywords[] = str_replace("-", " ", $product["slug"]);
        }

        // mô tả ngắn
        if(!empty($product["short_description"])){
            $keywords[] = $product["short_description"];
        }

        // danh mục
        if(!empty($product["category_name"])){
            $keywords[] = $product["category_name"];
        }

        return $keywords;
    }

    // Lấy các gói của đúng một sản phẩm (tìm theo tên).
    private function findProductsByName($question)
    {
        $q = $this->normalizeText($question);

        $products = $this->getProducts();

        $best = null;
        $bestScore = 0;

        foreach($products as $product){

            $score = 0;

            $keywords = $this->getProductKeywords($product);

            foreach($keywords as $keyword){

                $keyword = $this->normalizeText($keyword);

                // Khớp nguyên cụm
                if(str_contains($q,$keyword)){
                    $score += 100;
                    continue;
                }

                // Chấm theo từng từ
                $words = explode(" ",$keyword);

                foreach($words as $word){

                    if(strlen($word)<3){
                        continue;
                    }

                    if(str_contains($q,$word)){
                        $score += 10;
                    }
                }
            }

            if($score > $bestScore){
                $bestScore = $score;
                $best = $product;
            }
        }

        if($bestScore < 20){
            return null;
        }

        return $best;
    }
    private function findProductByName($question)
    {
        $q = $this->normalizeText($question);

        foreach($this->getProducts() as $product){

            $name = $this->normalizeText($product["name"]);

            if(str_contains($q,$name)){
                return $product;
            }
        }

        return null;
    }

    // Tìm sản phẩm phù hợp nhất
    private function findBestProducts($question)
    {
        $products = $this->getProducts();

        $results = [];

        foreach ($products as $product)
        {
            $score = 0;

            // Tên sản phẩm
            $score += $this->similarity($question, $product["name"]) * 3;

            // Mô tả ngắn
            $score += $this->similarity($question, $product["short_description"]) * 5;

            // Danh mục
            $score += $this->similarity($question, $product["category_name"]) * 2;

            // Nếu hỏi đúng nguyên cụm mô tả ngắn
            if(str_contains(
                $this->normalizeText($product["short_description"]),
                $this->normalizeText($question)
            )){
                $score += 10;
            }

            $product["score"] = $score;

            $results[] = $product;
        }

        usort($results,function($a,$b){
            return $b["score"] <=> $a["score"];
        });

        if($results[0]["score"] < 5){
            return [];
        }

        return array_slice($results,0,3);
    }

    // Tìm gói dịch vụ phù hợp (1 gói dịch vụ)
    private function findBestPackage($question)
    {
        $packages = $this->getPackages();

        $best = null;
        $bestScore = 0;

        foreach ($packages as $package)
        {
            $document =
                $package['package_name']." ".
                $package['duration_time']." ".
                $package['product_name'];

            $score = $this->similarity($question, $document);

            if($score > $bestScore)
            {
                $bestScore = $score;
                $best = $package;
            }
        }

        if($bestScore < 2)
        {
            return null;
        }

        return $best;
    }

    // Tìm gói dịch vụ phù hợp (theo số tiền)
    private function findPackagesByBudget($budget, $productId = null)
    {
        $delta = 3000000; // chênh lệch tối đa 3 triệu

        if($productId){

            $stmt = $this->conn->prepare("
                SELECT
                    pp.*,
                    p.name AS product_name
                FROM product_packages pp
                JOIN products p ON p.id = pp.product_id
                WHERE p.id = ?
                AND ABS(pp.total_price - ?) <= ?
                ORDER BY ABS(pp.total_price - ?)
                LIMIT 5
            ");

            $stmt->execute([
                $productId,
                $budget,
                $delta,
                $budget
            ]);

        }else{

            $stmt = $this->conn->prepare("
                SELECT
                    pp.*,
                    p.name AS product_name
                FROM product_packages pp
                JOIN products p ON p.id = pp.product_id
                WHERE ABS(pp.total_price - ?) <= ?
                ORDER BY ABS(pp.total_price - ?)
                LIMIT 5
            ");

            $stmt->execute([
                $budget,
                $delta,
                $budget
            ]);
        }

        return $stmt->fetchAll(PDO::FETCH_ASSOC);
    }

    // Tìm 2 sản phẩm trong câu hỏi
    private function findProductsForCompare($question)
    {
        $q = $this->normalizeText($question);

        $products = [];

        foreach($this->getProducts() as $product){

            foreach($this->getProductKeywords($product) as $keyword){

                $keyword = $this->normalizeText($keyword);

                if(str_contains($q,$keyword)){
                    $products[$product["id"]] = $product;
                    break;
                }
            }
        }

        return array_values($products);
    }

    // Chatbot
    public function getResponse($question)
    {
        $q = $this->normalizeText($question);

        // Chào hỏi
        $helloIntent = [
            "xin chao",
            "chao",
            "hello",
            "hi"
        ];

        $score = 0;

        foreach($helloIntent as $intent){
            $score = max($score, $this->similarity($q,$intent));
        }

        if($score >= 2){
            return [
                "reply"=>"👋 Xin chào, tôi là chatbot AI để hỗ trợ cho bạn! Tôi có thể tư vấn sản phẩm, gói dịch vụ hoặc báo giá cho bạn.! Bạn đang cần gì?",
                "action"=>"none"
            ];
        }

        // Liệt kê tất cả sản phẩm
        if (
            (
                str_contains($q, "san pham")
            )
            &&
            (
                str_contains($q, "tat ca") ||
                str_contains($q, "danh sach") ||
                str_contains($q, "gioi thieu") ||
                str_contains($q, "co nhung") ||
                str_contains($q, "the con") ||
                str_contains($q, "co gi") ||
                str_contains($q, "liet ke")
            )
        )
        {
            $products = $this->getProducts();

            $text = "📦 Hiện Viettel SME đang cung cấp các sản phẩm sau:\n\n";

            foreach($products as $p)
            {
                $text .= "• ".$p["name"]."\n";
            }

            return [
                "reply"=>$text,
                "action"=>"marketplace"
            ];
        }

        // Thống kê số lượng sản phẩm
        if(
            str_contains($q,"bao nhieu san pham") ||
            str_contains($q,"tong so san pham") ||
            str_contains($q,"may san pham")
        ){
            $stmt = $this->conn->query("
                SELECT COUNT(*) total
                FROM products
            ");

            $total = $stmt->fetch(PDO::FETCH_ASSOC)["total"];

            return [
                "reply"=>"📦 Hiện Viettel SME đang có {$total} sản phẩm.",
                "action"=>"marketplace"
            ];
        }

        // Thống kê số lượng gói dịch vụ
        if (
            (
                str_contains($q, "goi") ||
                str_contains($q, "goi dich vu")
            )
            &&
            (
            str_contains($q,"bao nhieu") ||
            str_contains($q,"tong") ||
            str_contains($q,"may")
            )
        ){
            $stmt = $this->conn->query("
                SELECT COUNT(*) total
                FROM product_packages
            ");

            $total = $stmt->fetch(PDO::FETCH_ASSOC)["total"];

            return [
                "reply"=>"📦 Hiện Viettel SME đang có {$total} gói dịch vụ.",
                "action"=>"marketplace"
            ];
        }

        // Thống kê số lượng danh mục
        if (
            (
                str_contains($q, "danh mục") ||
                str_contains($q, "loai san pham")
            )
            &&
            (
            str_contains($q,"bao nhieu") ||
            str_contains($q,"tong") ||
            str_contains($q,"may")
            )
        ){
            $stmt = $this->conn->query("
                SELECT COUNT(*) total
                FROM categories
            ");

            $total = $stmt->fetch(PDO::FETCH_ASSOC)["total"];

            return [
                "reply"=>"📦 Hiện Viettel SME đang có {$total} danh mục.",
                "action"=>"marketplace"
            ];
        }

        // Liệt kê tất cả gói dịch vụ
        if (
            (
                str_contains($q, "goi") ||
                str_contains($q, "goi dich vu")
            )
            &&
            (
                str_contains($q, "tat ca") ||
                str_contains($q, "danh sach") ||
                str_contains($q, "liet ke") ||
                str_contains($q, "co nhung") ||
                str_contains($q, "the con") ||
                str_contains($q, "co gi") ||
                str_contains($q, "gioi thieu")
            )
        )
        {
            $packages = $this->getPackages();

            $text = "💼 Hiện Viettel SME đang có các gói dịch vụ sau:\n\n";

            foreach($packages as $p)
            {
                $text .=
                    "• ".$p["package_name"].
                    " - ".
                    number_format($p["total_price"],0,",",".").
                    " VNĐ\n";
            }

            return [
                "reply"=>$text,
                "action"=>"marketplace"
            ];
        }

        // Liệt kê tất cả danh mục
        if (
            (
                str_contains($q, "danh muc") 
            )
            &&
            (
                str_contains($q, "tat ca") ||
                str_contains($q, "danh sach") ||
                str_contains($q, "co gi") ||
                str_contains($q, "co nhung") ||
                str_contains($q, "the con") ||
                str_contains($q, "gioi thieu") ||
                str_contains($q, "liet ke")
            )
        )
        {
            $stmt = $this->conn->query("
                SELECT *
                FROM categories
                ORDER BY id
            ");

            $categories = $stmt->fetchAll(PDO::FETCH_ASSOC);

            $text = "📂 Viettel SME hiện có các danh mục sau:\n\n";

            foreach($categories as $c)
            {
                $text .= "• ".$c["name"]."\n";
            }

            return [
                "reply"=>$text,
                "action"=>"marketplace"
            ];
        }

        // Tìm gói theo khoảng giá
        if(
            preg_match('/(\d+)\s*(tr|trieu|m|k|nghin|ngan)?\s*(den|-|toi)\s*(\d+)\s*(tr|trieu|m|k|nghin|ngan)?/',$q,$match)
        ){

            // Giá bắt đầu
            $from = (int)$match[1];
            $unit1 = strtolower($match[2] ?? "");

            if(in_array($unit1,["tr","trieu","m"])){
                $from *= 1000000;
            }
            elseif(in_array($unit1,["k","nghin","ngan"])){
                $from *= 1000;
            }

            // Giá kết thúc
            $to = (int)$match[4];
            $unit2 = strtolower($match[5] ?? "");

            if(in_array($unit2,["tr","trieu","m"])){
                $to *= 1000000;
            }
            elseif(in_array($unit2,["k","nghin","ngan"])){
                $to *= 1000;
            }

            // Đổi nếu nhập ngược
            if($from > $to){
                [$from,$to] = [$to,$from];
            }

            // Có tên sản phẩm hay không
            $product = $this->findProductByName($question);

            if($product){

                $stmt = $this->conn->prepare("
                    SELECT
                        pp.*,
                        p.name AS product_name
                    FROM product_packages pp
                    JOIN products p
                    ON pp.product_id=p.id
                    WHERE pp.product_id=?
                    AND pp.total_price BETWEEN ? AND ?
                    ORDER BY pp.total_price ASC
                    LIMIT 10
                ");

                $stmt->execute([
                    $product["id"],
                    $from,
                    $to
                ]);

            }else{

                $stmt = $this->conn->prepare("
                    SELECT
                        pp.*,
                        p.name AS product_name
                    FROM product_packages pp
                    JOIN products p
                    ON pp.product_id=p.id
                    WHERE pp.total_price BETWEEN ? AND ?
                    ORDER BY p.name,pp.total_price ASC
                    LIMIT 10
                ");

                $stmt->execute([
                    $from,
                    $to
                ]);
            }

            $packages = $stmt->fetchAll(PDO::FETCH_ASSOC);

            if(count($packages)==0){

                if($product){

                    return[
                        "reply"=>"Không tìm thấy gói dịch vụ nào của ".$product["name"].
                        " trong khoảng ".
                        number_format($from,0,",",".").
                        " - ".
                        number_format($to,0,",",".").
                        " VNĐ.",
                        "action"=>"consult"
                    ];

                }

                return[
                    "reply"=>"Không tìm thấy gói dịch vụ nào trong khoảng ".
                    number_format($from,0,",",".").
                    " - ".
                    number_format($to,0,",",".").
                    " VNĐ.",
                    "action"=>"consult"
                ];
            }

            $context =
            "Người dùng đang tìm gói dịch vụ trong khoảng ".
            number_format($from,0,",",".").
            " - ".
            number_format($to,0,",",".").
            " VNĐ.\n\n";

            $context .= "Các gói tìm được:\n\n";

            foreach($packages as $p){

                $context .=
                    "Sản phẩm: ".$p["product_name"]."\n".
                    "Tên gói: ".$p["package_name"]."\n".
                    "Giá: ".number_format($p["total_price"],0,",",".")." VNĐ\n\n";
            }

            $reply = $this->askGemini($question, $context);
            
            if($reply === false){
                return $this->aiBusyResponse();
            }


            return [
                "reply"=>$reply,
                "action"=>"consult"
            ];
        }

        // Tìm gói dịch vụ theo ngân sách

        if(preg_match('/(\d+)\s*(tr|trieu|m|k|nghin|ngan)?/',$q,$match))
        {
            $budget = (int)$match[1];

            if(isset($match[2]))
            {
                $unit = strtolower($match[2]);

                if(in_array($unit,["tr","trieu","m"])){
                    $budget *= 1000000;
                }
                elseif(in_array($unit,["k","nghin","ngan"])){
                    $budget *= 1000;
                }
            }

            // Nếu có tên sản phẩm
            $product = $this->findProductByName($question);
            $productId = $product ? $product["id"] : null;

            $packages = $this->findPackagesByBudget($budget,$productId);

            // Không tìm thấy gói phù hợp
            if(count($packages) == 0){

                if($product){
                    return [
                        "reply"=>"Hiện chưa có gói nào của ".$product["name"].
                                " phù hợp với ngân sách khoảng ".
                                number_format($budget,0,",",".").
                                " VNĐ.",
                        "action"=>"consult"
                    ];
                }

                return [
                    "reply"=>"Hiện chưa có gói dịch vụ nào phù hợp với ngân sách khoảng ".
                            number_format($budget,0,",",".").
                            " VNĐ.",
                    "action"=>"consult"
                ];
            }

            // Chuẩn bị dữ liệu cho Gemini
            $context =
            "Người dùng có ngân sách khoảng ".
            number_format($budget,0,",",".").
            " VNĐ.\n\n";

            if($product){
                $context .=
                "Chỉ xét các gói của sản phẩm: ".
                $product["name"]."\n\n";
            }

            $context .= "Các gói gần với ngân sách:\n\n";

            foreach($packages as $p){

                $context .=
                    "Sản phẩm: ".$p["product_name"]."\n".
                    "Tên gói: ".$p["package_name"]."\n".
                    "Giá: ".number_format($p["total_price"],0,",",".")." VNĐ\n\n";
            }

            $context .=
            "Hãy trả lời bằng tiếng Việt tự nhiên.\n".
            "- Trước tiên cho biết gói nào phù hợp nhất với ngân sách.\n".
            "- Nếu chưa có gói đúng mức giá thì gợi ý các gói thấp hơn hoặc cao hơn gần nhất.\n".
            "- Giải thích ngắn gọn vì sao nên chọn từng gói.\n".
            "- Kết thúc bằng câu hỏi người dùng có muốn tư vấn chi tiết hay không.\n".
            "Không được bịa thêm sản phẩm hoặc gói dịch vụ ngoài dữ liệu đã cung cấp.";

            $reply = $this->askGemini($question,$context);

            if($reply === false){
                return $this->aiBusyResponse();
            }

            return [
                "reply"=>$reply,
                "action"=>"consult"
            ];
        }

        // Gói rẻ nhất
        if(
            (
                str_contains($q,"re") ||
                str_contains($q,"re nhat") ||
                str_contains($q,"thap nhat")
            )
            &&
            (
                str_contains($q,"goi") ||
                str_contains($q,"goi dich vu") ||
                str_contains($q,"gia")
            )

        )
        {
            $packages = $this->getPackages();

            // nếu câu hỏi có tên sản phẩm
            $product = $this->findProductByName($question);

            if($product){

                $packages = array_filter($packages,function($p) use($product){
                    return $p["product_id"] == $product["id"];
                });

                $packages = array_values($packages);

                if(count($packages)==0){
                    return [
                        "reply"=>"Sản phẩm ".$product["name"]." hiện chưa có gói dịch vụ.",
                        "action"=>"consult"
                    ];
                }
            }

            usort($packages,function($a,$b){
                return $a["total_price"] <=> $b["total_price"];
            });

            $p = $packages[0];

            return [
                "reply"=>
                "💰 Gói có giá thấp nhất là:\n\n".
                "Sản phẩm: ".$p["product_name"].
                "\nGói: ".$p["package_name"].
                "\nGiá: ".number_format($p["total_price"],0,",",".")." VNĐ",
                "action"=>"consult"
            ];
        }

        // Gói đắt nhất
        if(
            (
                str_contains($q,"dat nhat") ||
                str_contains($q,"mac nhat") ||
                str_contains($q,"cao nhat")
            )
            &&
            (
                str_contains($q,"goi") ||
                str_contains($q,"goi dich vu") ||
                str_contains($q,"gia")
            )

        )
        {
            $packages = $this->getPackages();

            $product = $this->findProductByName($question);

            if($product){

                $packages = array_filter($packages,function($p) use($product){
                    return $p["product_id"] == $product["id"];
                });

                $packages = array_values($packages);

                if(count($packages)==0){
                    return [
                        "reply"=>"Sản phẩm ".$product["name"]." hiện chưa có gói dịch vụ.",
                        "action"=>"consult"
                    ];
                }
            }

            usort($packages,function($a,$b){
                return $b["total_price"] <=> $a["total_price"];
            });

            $p = $packages[0];

            return [
                "reply"=>
                "💎 Gói có giá cao nhất là:\n\n".
                "Sản phẩm: ".$p["product_name"].
                "\nGói: ".$p["package_name"].
                "\nGiá: ".number_format($p["total_price"],0,",",".")." VNĐ",
                "action"=>"consult"
            ];
        }

        //Thống kê số lượng gói của một sản phẩm 
        if (
            (
                str_contains($q, "bao nhieu goi") ||
                str_contains($q, "may goi") ||
                str_contains($q, "tong so goi")
            )
        )
        {
            $product = $this->findProductsByName($question);

            if($product){

                $stmt = $this->conn->prepare("
                    SELECT COUNT(*) AS total
                    FROM product_packages
                    WHERE product_id = ?
                ");

                $stmt->execute([$product["id"]]);

                $total = $stmt->fetch(PDO::FETCH_ASSOC)["total"];

                return [
                    "reply"=>"📦 ".$product["name"]." hiện có ".$total." gói dịch vụ.",
                    "action"=>"consult"
                ];
            }
        }

        // Hỏi các gói của một sản phẩm
        if(
            str_contains($q,"goi") ||
            str_contains($q,"goi dich vu") ||
            str_contains($q,"dich vu")
        ){

            $product = $this->findProductsByName($question);

            if($product){

                $packages = $this->getPackagesByProduct($product["id"]);

                if(count($packages)>0){

                    $reply = "📦 Các gói dịch vụ của ".$product["name"].":\n\n";

                    foreach($packages as $p){

                        $reply .=
                            "• ".$p["package_name"].
                            "\n  - Thời hạn: ".$p["duration_time"].
                            "\n  - Giá: ".
                            number_format($p["total_price"],0,",",".").
                            " VNĐ\n\n";
                    }

                    return [
                        "reply"=>$reply,
                        "action"=>"consult",
                        "product"=>$product
                    ];
                }

                return [
                    "reply"=>"Sản phẩm ".$product["name"]." hiện chưa có gói dịch vụ.",
                    "action"=>"consult"
                ];
            }
        }

        // So sánh hai sản phẩm
        if(
            str_contains($q,"so sanh") ||
            str_contains($q,"khac nhau") ||
            str_contains($q,"phan tich") ||
            str_contains($q,"tot hon")
        ){

            $products = $this->findProductsForCompare($question);

            if(count($products) >= 2){

                $p1 = $products[0];
                $p2 = $products[1];

                $context = "So sánh hai sản phẩm sau:\n\n";

                $context .=
                "Sản phẩm 1:\n".
                "Tên: ".$p1["name"]."\n".
                "Danh mục: ".$p1["category_name"]."\n".
                "Mô tả ngắn: ".$p1["short_description"]."\n".
                "Mô tả chi tiết: ".$p1["description"]."\n".
                "Đánh giá: ".$p1["rating"]."/5\n\n";

                $context .=
                "Sản phẩm 2:\n".
                "Tên: ".$p2["name"]."\n".
                "Danh mục: ".$p2["category_name"]."\n".
                "Mô tả ngắn: ".$p2["short_description"]."\n".
                "Mô tả chi tiết: ".$p2["description"]."\n".
                "Đánh giá: ".$p2["rating"]."/5\n\n";

                $context .=
                "Hãy so sánh hai sản phẩm trên bằng tiếng Việt.\n".
                "Nêu điểm giống, điểm khác nhau, ưu điểm của từng sản phẩm ".
                "và cuối cùng gợi ý nên chọn sản phẩm nào theo từng nhu cầu.";

                $reply = $this->askGemini($question, $context);

                if($reply === false){

                    return [
                        "reply"=>"🤖 Hệ thống AI hiện đang quá tải. Vui lòng thử lại trong giây lát.",
                        "action"=>"none"
                    ];
                }

                return [
                    "reply"=>$reply,
                    "action"=>"marketplace"
                ];
            }

            return[
                "reply"=>"Bạn vui lòng nhập tên hai sản phẩm cần so sánh.",
                "action"=>"marketplace"
            ];
        }

        // Liên hệ
        if(

            str_contains($q,"lien he") ||
            str_contains($q,"lien lac") ||
            str_contains($q,"ket noi") ||
            str_contains($q,"gui lien he") ||
            str_contains($q,"lam sao de lien he") ||
            str_contains($q,"muon lien he") ||
            str_contains($q,"toi muon lien he") ||
            str_contains($q,"cach lien he") ||
            str_contains($q,"huong dan lien he")

        )
        {
            return [

                "reply"=>
                "📞 Nếu bạn cần liên hệ với Viettel SVE, vui lòng điền đầy đủ thông tin vào biểu mẫu liên hệ bên dưới. Chúng tôi sẽ tiếp nhận và phản hồi bạn trong thời gian sớm nhất.",

                "action"=>"contact"

            ];
        }

        // Tư vấn
        if(

            str_contains($q,"tu van") ||
            str_contains($q,"nhan tu van") ||
            str_contains($q,"dang ky tu van") ||
            str_contains($q,"dat lich tu van") ||
            str_contains($q,"toi muon tu van") ||
            str_contains($q,"muon tu van") ||
            str_contains($q,"can tu van") ||
            str_contains($q,"huong dan tu van")||
            str_contains($q,"bao gia") ||
            str_contains($q,"xin bao gia") ||
            str_contains($q,"dang ky") ||
            str_contains($q,"ho tro") ||
            str_contains($q,"tu van san pham") ||
            str_contains($q,"tu van dich vu")

        )
        {
            return [

                "reply"=>
                "📝 Nếu bạn cần tư vấn về sản phẩm hoặc dịch vụ của Viettel SVE, vui lòng nhấn vào nút <b>Nhận tư vấn</b> bên dưới và điền đầy đủ thông tin. Chúng tôi sẽ liên hệ hỗ trợ bạn trong thời gian sớm nhất.",

                "action"=>"consult"

            ];
        }

        // Tìm sản phẩm phù hợp
        $products = $this->findBestProducts($question);

        if(count($products) > 0){

            // Sản phẩm phù hợp nhất
            $product = $products[0];

            // Chuẩn bị dữ liệu gửi cho Gemini
            $context = "";

            $context .= "Tên sản phẩm: ".$product["name"]."\n";
            $context .= "Mô tả ngắn: ".$product["short_description"]."\n";
            $context .= "Mô tả chi tiết: ".$product["description"]."\n";
            $context .= "Đánh giá: ".$product["rating"]."/5\n";

            // Nếu có sản phẩm tương tự
            if(count($products) > 1){

                $context .= "\nCác sản phẩm liên quan:\n";

                for($i=1;$i<count($products);$i++){

                    $context .=
                        "- ".$products[$i]["name"].
                        " : ".$products[$i]["short_description"]."\n";
                }
            }

            // Nhờ Gemini diễn đạt
            $reply = $this->askGemini($question,$context);

            /*if($reply === false){
                return $this->aiBusyResponse();
            }*/
            // Thêm gợi ý hỏi   tiếp
            $reply .= "\n\n💡 Bạn có thể hỏi thêm:\n";
            $reply .= "• Các gói dịch vụ của ".$product["name"]." là gì?\n";
            $reply .= "• Giá của ".$product["name"]."\n";
            $reply .= "• Đặt lịch tư vấn ".$product["name"];

            return [
                "reply"=>$reply,
                "action"=>"marketplace",
                "product"=>$product
            ];
        }

        // Không tìm thấy
        return [
            "reply"=>"Xin lỗi, tôi chưa hiểu câu hỏi. Bạn có thể hỏi về sản phẩm, gói dịch vụ hoặc giá.",
            "action"=>"none"
        ];
    }

}    