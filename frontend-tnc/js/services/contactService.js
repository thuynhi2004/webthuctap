export async function getContacts() {
  const response = await fetch(
    "http://localhost:8088/webthuctap/backend-tnc/api/getContacts.php",
  );

  return await response.json();
}

export async function replyContact(data) {
  const response = await fetch(
    "http://localhost:8088/webthuctap/backend-tnc/api/reply_contact.php",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    },
  );

  return await response.json();
}

export async function getUserContacts(userId) {
  const response = await fetch(
    `http://localhost:8088/webthuctap/backend-tnc/api/get_user_contacts.php?user_id=${userId}`,
  );

  return await response.json();
}
