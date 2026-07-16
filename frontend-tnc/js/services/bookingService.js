const API = "http://localhost:8088/webthuctap/backend-tnc/api/bookings.php";

export async function getBookings(email) {
  const res = await fetch(`${API}?email=${encodeURIComponent(email)}`);

  return await res.json();
}
