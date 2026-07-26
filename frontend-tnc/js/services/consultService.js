export async function getConsultRequests() {
  const response = await fetch(
    "http://localhost:8088/webthuctap/backend-tnc/api/get_consult_requests.php",
  );

  return await response.json();
}

export async function updateConsultStatus(data) {
  const response = await fetch(
    "http://localhost:8088/webthuctap/backend-tnc/api/update_consult_status.php",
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

export async function assignEmployee(data) {
  const response = await fetch(
    "http://localhost:8088/webthuctap/backend-tnc/api/assign_employee.php",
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
