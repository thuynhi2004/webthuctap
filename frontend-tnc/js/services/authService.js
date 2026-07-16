export async function register(data) {
  const response = await fetch(
    "http://localhost:8088/webthuctap/backend-tnc/api/register.php",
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

export async function verifyOtp(data) {
  const response = await fetch(
    "http://localhost:8088/webthuctap/backend-tnc/api/verify_otp.php",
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

export async function login(data) {
  const response = await fetch(
    "http://localhost:8088/webthuctap/backend-tnc/api/login.php",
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
