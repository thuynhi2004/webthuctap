export default function HomeView(
  products = [],
  limit = 6,
  currentCategory = "all",
  keyword = "",
) {
  return `
    <section class="hero">

      <div class="container hero-content">

        <div class="hero-image">
          <img
            src="./assets/images/banner.png"
            alt="Banner SME"
          >
        </div>

        <div class="hero-text">

          <h1>
            Chợ ứng dụng SME Viettel
          </h1>

          <p>
            Nền tảng giới thiệu giải pháp chuyển đổi số dành cho doanh nghiệp,
            giúp tối ưu vận hành và nâng cao hiệu quả kinh doanh.
          </p>

        </div>

      </div>

    </section>

    <!-- Marketplace -->
    <section class="marketplace">

      <div class="marketplace-layout">

        <!-- Sidebar -->
        <aside class="sidebar">

          <div class="search-box">
            <i class="fa-solid fa-magnifying-glass"></i>

            <input
              type="text"
              id="searchInput"
              value="${keyword}"
              placeholder="Tìm kiếm từ khóa"
            >

          </div>

          <div class="category-list">

            <a class="category ${
              currentCategory === "all" ? "active" : ""
            }" data-category="all">
              Tất cả sản phẩm
            </a>

            <a class="category ${
              currentCategory === "1" ? "active" : ""
            }" data-category="1">
              Sản phẩm thiết yếu
            </a>

            <a class="category ${
              currentCategory === "2" ? "active" : ""
            }" data-category="2">
              Quản trị doanh nghiệp
            </a>

            <a class="category ${
              currentCategory === "3" ? "active" : ""
            }" data-category="3">
              Sản phẩm chuyên ngành
            </a>

            <a class="category ${
              currentCategory === "4" ? "active" : ""
            }" data-category="4">
              Internet, viễn thông
            </a>

          </div>

        </aside>

        <!-- Product Area -->
        <section class="product-area">

        <div class="product-grid">
          

          ${products
            .slice(0, limit)
            .map(
              (product) => `
                <div class="product-card">

                  <div class="product-image">
                    <img
                      src="./assets/images/${product.image}"
                      alt="${product.name}"
                    >
                  </div>

                  <h3>${product.name}</h3>

                  <p>${product.short_description}</p>

                  <button
                    class="detail-btn"
                    data-id="${product.id}"
                  >
                    Xem chi tiết
                  </button>

                </div>
              `,
            )
            .join("")}  

          </div>

              <div class="load-more">

                ${
                  limit < products.length
                    ? `
                      <button id="loadMoreBtn">
                        Xem thêm
                      </button>
                    `
                    : ""
                }

                ${
                  limit > 6
                    ? `
                      <button id="showLessBtn">
                        Ẩn bớt
                      </button>
                    `
                    : ""
                }

              </div>

        </section>

      </div>

    </section>
  `;
}
