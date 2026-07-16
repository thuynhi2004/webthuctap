export async function getAllPackages() {
  const response = await fetch(
    "http://localhost:8088/webthuctap/backend-tnc/api/get_all_packages.php",
  );

  return await response.json();
}

export async function getPackageEdit(id) {
  const response = await fetch(
    `http://localhost:8088/webthuctap/backend-tnc/api/product_package.php?id=${id}`,
  );

  return await response.json();
}

export async function updatePackage(data) {
  const response = await fetch(
    "http://localhost:8088/webthuctap/backend-tnc/api/update_package.php",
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
