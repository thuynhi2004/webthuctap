<?php

class ConsultRequestCls {

    private $conn;
    private $table = "consult_requests";

    public function __construct($db) {
        $this->conn = $db;
    }

    public function create($data) {

        $sql = "
            INSERT INTO {$this->table}
            (
                full_name,
                phone,
                company_name,
                company_email,
                product_id,
                am_code,
                broker_code
            )
            VALUES
            (
                :full_name,
                :phone,
                :company_name,
                :company_email,
                :product_id,
                :am_code,
                :broker_code
            )
        ";

        $stmt = $this->conn->prepare($sql);

        return $stmt->execute([
            ':full_name' => $data['full_name'],
            ':phone' => $data['phone'],
            ':company_name' => $data['company_name'],
            ':company_email' => $data['company_email'],
            ':product_id' => $data['product_id'],
            ':am_code' => $data['am_code'],
            ':broker_code' => $data['broker_code']
        ]);
    }
}