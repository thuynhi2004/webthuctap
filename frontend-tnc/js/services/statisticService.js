/*thống kê*/

export async function getStatistic() {
  const response = await fetch(
    "http://localhost:8088/webthuctap/backend-tnc/api/get_statistics.php",
  );

  return await response.json();
}
