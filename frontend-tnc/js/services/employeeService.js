const API = "http://localhost:8088/webthuctap/backend-tnc/api/employees.php";

export async function getEmployees() {
  const res = await fetch(API);
  return await res.json();
}
