export async function createReview(data) {
  const response = await fetch(
    "http://localhost:8088/webthuctap/backend-tnc/api/create_review.php",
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

export async function getReviews(productId) {
  const response = await fetch(
    `http://localhost:8088/webthuctap/backend-tnc/api/get_reviews.php?product_id=${productId}`,
  );

  return await response.json();
}

export async function getReviewsAdmin() {
  const response = await fetch(
    "http://localhost:8088/webthuctap/backend-tnc/api/get_reviews_admin.php",
  );

  return await response.json();
}

export async function updateReviewStatus(data) {
  const response = await fetch(
    "http://localhost:8088/webthuctap/backend-tnc/api/update_review_status.php",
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

export async function deleteReview(id) {
  const response = await fetch(
    "http://localhost:8088/webthuctap/backend-tnc/api/delete_review.php",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ id }),
    },
  );

  return await response.json();
}

export async function getUserReviews(userId) {
  const response = await fetch(
    `http://localhost:8088/webthuctap/backend-tnc/api/get_user_reviews.php?user_id=${userId}`,
  );

  return await response.json();
}
