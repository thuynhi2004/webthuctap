export default function ProductDetailView(
  product,
  currentTab = "overview",
  packages = [],
  relatedProducts = [],
  reviews = [],
) {
  return `
  
    <div class="breadcrumb">

      <a href="#/marketplace">
        Chợ ứng dụng
      </a>

      <span>></span>

      <span>${product.name}</span>

    </div>

    <section class="product-detail">

      <div class="detail-card">

        <div class="detail-left">

          <img
            src="./assets/images/${product.image}"
            alt="${product.name}"
          >

        </div>

        <div class="detail-right">

          <h1>${product.name}</h1>

          <p class="slogan">
            ${product.slogan || ""}
          </p>

          <div class="rating">
            ⭐ ${product.rating}
          </div>

          <div class="developer">
            ${product.developer}
          </div>

        </div>

      </div>

      <div class="detail-tabs">

        <button
          class="tab-btn ${currentTab === "overview" ? "active" : ""}"
          data-tab="overview"
        >
          Tổng quan
        </button>

        <button
          class="tab-btn ${currentTab === "feature" ? "active" : ""}"
          data-tab="feature"
        >
          Tính năng
        </button>

        <button
          class="tab-btn ${currentTab === "price" ? "active" : ""}"
          data-tab="price"
        >
          Bảng giá
        </button>

        <button
          class="tab-btn ${currentTab === "guide" ? "active" : ""}"
          data-tab="guide"
        >
          Hướng dẫn và Tài nguyên
        </button>

        <button
          class="tab-btn ${currentTab === "review" ? "active" : ""}"
          data-tab="review"
        >
          Đánh giá
        </button>

      </div>

      <div class="tab-content">

        ${
          currentTab === "overview"
            ? (product.overview || "Chưa có dữ liệu.").replace(/\n/g, "<br>")
            : ""
        }

        ${
          currentTab === "feature"
            ? (product.feature_content || "Chưa có dữ liệu.").replace(
                /\n/g,
                "<br>",
              )
            : ""
        }

        ${
          currentTab === "price"
            ? `
              <div class="price-layout">

                <div class="price-filter">

                  <h3>Bộ lọc</h3>

                  <input
                    type="text"
                    placeholder="Tìm kiếm từ khóa"
                    class="filter-input"
                  >

                  <div class="filter-group">

                    <h4>Khoảng giá</h4>

                    <input
                      type="range"
                      id="priceRange"
                      min="0"
                      max="100000000"
                      step="1000000"
                      value="100000000"
                      class="price-range"
                    >

                    <div class="price-range-values">

                      <div class="price-box min-price">
                        0đ
                      </div>

                      <div class="price-box max-price" id="priceValue">
                        100.000.000đ
                      </div>

                    </div>

                  </div>


                </div>

                <div class="package-list" id="packageList">

                  ${packages
                    .map(
                      (item) => `
                        <div class="package-card">

                          <h3>
                            ${item.package_name}
                          </h3>

                          <div class="package-info">

                            <p>
                              <span>Số lượng</span>
                              <strong>${item.quantity}</strong>
                            </p>

                            <p>
                              <span>Thời gian sử dụng</span>
                              <strong>${item.duration_time}</strong>
                            </p>

                            <p>
                              <span>Phí khởi tạo</span>
                              <strong>
                                ${Number(item.setup_fee).toLocaleString()} đ
                              </strong>
                            </p>

                          </div>

                          <div class="package-price">

                            <span>Tổng tiền</span>

                            <h2>
                              ${Number(item.total_price).toLocaleString()} đ
                            </h2>

                          </div>

                            <button
                                class="buy-btn booking-package-btn"
                                data-product="${item.product_id}">
                                Đặt lịch
                            </button>

                        </div>
                      `,
                    )
                    .join("")}

                </div>

              </div>
            `
            : ""
        }

        ${
          currentTab === "guide"
            ? `
              <div class="support-center">

                <h2>
                  TRUNG TÂM
                  <span>HỖ TRỢ NGƯỜI DÙNG</span>
                </h2>

                <div class="support-grid">

                  <div class="support-card">

                    <h3>Hướng dẫn sử dụng</h3>

                    <p>
                      Văn bản, công văn, nghị định và hướng dẫn sử dụng sản phẩm
                    </p>

                    <button>
                      Xem nội dung
                    </button>

                  </div>

                  <div class="support-card">

                    <h3>Tài nguyên</h3>

                    <p>
                      Bộ cài, các phần mềm hỗ trợ trong quá trình sử dụng sản phẩm
                    </p>

                    <button>
                      Xem tài nguyên
                    </button>

                  </div>

                  <div class="support-card">

                    <h3>Câu hỏi thường gặp</h3>

                    <p>
                      Tổng hợp các câu hỏi và giải đáp từ khách hàng.
                    </p>

                    <button>
                      Xem danh sách
                    </button>

                  </div>

                  <div class="support-card">

                    <h3>Điều khoản và chính sách</h3>

                    <p>
                      Tổng hợp các điều khoản và chính sách của Viettel.
                    </p>

                    <button>
                      Xem nội dung
                    </button>

                  </div>

                  <div class="support-card">

                    <h3>Nội dung cập nhật phiên bản</h3>

                    <p>
                      Xem các thay đổi và thông báo về các tính năng mới.
                    </p>

                    <button>
                      Xem nội dung
                    </button>

                  </div>

                </div>

              </div>
            `
            : ""
        }

        ${
          currentTab === "review"
            ? `
              <div class="review-container">

                <div class="review-header">
                  <h2>Đánh giá sản phẩm</h2>
                  <p>Chia sẻ trải nghiệm của bạn về sản phẩm.</p>
                </div>

                ${
                  localStorage.getItem("user")
                    ? `
                      <div class="review-form">

                        <div class="rating-select">

                          <span>Đánh giá:</span>

                          <div class="star-rating">

                            <i class="fa-solid fa-star star" data-value="1"></i>
                            <i class="fa-solid fa-star star" data-value="2"></i>
                            <i class="fa-solid fa-star star" data-value="3"></i>
                            <i class="fa-solid fa-star star" data-value="4"></i>
                            <i class="fa-solid fa-star star" data-value="5"></i>

                          </div>

                          <input
                            type="hidden"
                            id="reviewRating"
                            value="0"
                          >

                        </div>

                        <textarea
                          id="reviewContent"
                          placeholder="Nhập nội dung đánh giá..."
                        ></textarea>

                        <button id="submitReview">
                          Gửi đánh giá
                        </button>

                      </div>
                    `
                    : `
                      <div class="review-login">
                        Vui lòng đăng nhập để đánh giá sản phẩm.
                      </div>
                    `
                }

                <div class="review-list">

                  ${
                    reviews.length
                      ? reviews
                          .map(
                            (item) => `
                        <div class="review-card">

                          <div class="review-top">

                            <div class="review-user">
                              <i class="fa-solid fa-user"></i>
                              ${item.user_name}
                            </div>

                            <div class="review-stars">
                              ${"⭐".repeat(item.rating)}
                            </div>

                          </div>

                          <p class="review-content">
                            ${item.content}
                          </p>

                          <span class="review-date">
                            ${item.created_at}
                          </span>

                        </div>
                      `,
                          )
                          .join("")
                      : `
                        <div class="empty-review">
                          Chưa có đánh giá nào.
                        </div>
                      `
                  }

                </div>

              </div>
            `
            : ""
        }
        
      </div>

      <div class="related-section">

        <h2>
          Sản phẩm liên quan
        </h2>

        <div class="related-grid">

          ${relatedProducts
            .map(
              (item) => `
                <div class="related-card">

                  <img
                    src="./assets/images/${item.image}"
                    alt="${item.name}"
                  >

                  <h3>
                    ${item.name}
                  </h3>

                  <p>
                    ${item.short_description}
                  </p>

                  <button
                    class="related-btn detail-btn"
                    data-id="${item.id}"
                  >
                    Xem chi tiết
                  </button>

                </div>
              `,
            )
            .join("")}

        </div>

      </div>

    </section>
  `;
}
