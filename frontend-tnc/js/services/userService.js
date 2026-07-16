export async function getUsers() {
  const response = await fetch(
    "http://localhost:8088/webthuctap/backend-tnc/api/getUsers.php",
  );

  return await response.json();
}

// đổi mật khẩu
export async function changePassword(data) {
  const response = await fetch(
    "http://localhost:8088/webthuctap/backend-tnc/api/change_password.php",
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
