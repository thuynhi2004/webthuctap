const API = "http://localhost:8088/webthuctap/backend-tnc/api/bookings.php";

export async function getBookings(email) {
  const res = await fetch(`${API}?email=${encodeURIComponent(email)}`);

  return await res.json();
}

/*khách khàng hủy đặt lịch*/
export async function cancelBooking(id) {
  const res = await fetch(
    "http://localhost:8088/webthuctap/backend-tnc/api/cancel_booking.php",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ id }),
    },
  );

  return await res.json();
}
