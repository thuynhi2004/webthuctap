export async function getCustomerDetail(userId) {
  const response = await fetch(
    `http://localhost:8088/webthuctap/backend-tnc/api/customer_detail.php?user_id=${userId}`,
  );

  return await response.json();
}
