export async function getProducts() {
  const response = await fetch(
    "http://localhost:8088/SME_WEB/backend-tnc/api/products.php",
  );

  return await response.json();
}

export async function getProductById(id) {
  const response = await fetch(
    `http://localhost:8088/SME_WEB/backend-tnc/api/products.php?id=${id}`,
  );

  return await response.json();
}

export async function getPackagesByProductId(productId) {
  const response = await fetch(
    `http://localhost:8088/SME_WEB/backend-tnc/api/product_packages.php?product_id=${productId}`,
  );

  return await response.json();
}

export async function createConsultRequest(data) {
  const response = await fetch(
    "http://localhost:8088/SME_WEB/backend-tnc/api/consult_requests.php",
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
