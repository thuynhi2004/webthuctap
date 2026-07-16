<?php

class ContactCls {

    private $conn;

    public function __construct($db) {
        $this->conn = $db;
    }

    public function getAll() {

        $sql = "
            SELECT
                c.id,
                c.content,
                c.reply,
                c.status,
                c.created_at,
                u.name,
                u.email,
                u.phone
            FROM contacts c
            JOIN users u
                ON c.user_id = u.id
            ORDER BY c.id DESC
        ";

        $stmt = $this->conn->prepare($sql);
        $stmt->execute();

        return $stmt->fetchAll(PDO::FETCH_ASSOC);
    }

    public function reply($id, $reply) {

    $sql = "
        UPDATE contacts
        SET reply = ?,
            status = 'replied'
        WHERE id = ?
    ";

    $stmt = $this->conn->prepare($sql);

    return $stmt->execute([
        $reply,
        $id
    ]);
    
    }

    public function getByUser($user_id)
    {
        $sql = "SELECT *
                FROM contacts
                WHERE user_id = ?
                ORDER BY created_at DESC";

        $stmt = $this->conn->prepare($sql);

        $stmt->execute([$user_id]);

        return $stmt->fetchAll(PDO::FETCH_ASSOC);
    }

}