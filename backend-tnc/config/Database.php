<?php
class Database {

    private $host = "localhost";
    private $dbname = "webthuctap";
    private $username = "root";
    private $password = "";

    public $conn;

    public function connect() {

        $this->conn = null;

        try {

            $this->conn = new PDO(
                "mysql:host={$this->host};dbname={$this->dbname};charset=utf8",
                $this->username,
                $this->password
            );

        } catch(PDOException $e) {

            echo $e->getMessage();
        }

        return $this->conn;
    }
}