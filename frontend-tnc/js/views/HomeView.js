export default function HomeView(
  products = [],
  limit = 6,
  currentCategory = "all",
  keyword = "",
) {
  const user = JSON.parse(localStorage.getItem("user"));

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
            Chợ ứng dụng SVE Viettel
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

    <div class="consult-floating">

      <button id="consultBtn">
        Nhận tư vấn
      </button>

    </div>

    <div id="consultModal" class="consult-modal">

      <div class="consult-box">

        <button id="closeModal" class="close-modal">
          ×
        </button>

        <div class="consult-left">

          <img
            src="./assets/images/booking.png"
            alt="Tư vấn"
          >

        </div>

        <div class="consult-right">

          <h2>Đăng ký nhận tư vấn</h2>

          <form class="consult-form">

            <div class="form-group">
              <label>
                Họ và tên người liên hệ <span>*</span>
              </label>

              <input
                type="text"
                id="fullName"
                placeholder="Nhập họ và tên"
              >
            </div>

            <div class="form-group">
              <label>
                Số điện thoại <span>*</span>
              </label>

              <input
                type="text"
                id="phone"
                placeholder="+84"
              >
            </div>

            <div class="form-group">
              <label>
                Tên công ty <span>*</span>
              </label>

              <input
                type="text"
                id="companyName"
                placeholder="Nhập tên công ty"
              >
            </div>

            <div class="form-group">
              <label>
                Email công ty <span>*</span>
              </label>

              <input
                type="email"
                id="companyEmail"
                placeholder="Nhập email"
              >
            </div>

            <div class="form-group">
              <label>
                Giờ tư vấn <span>*</span>
              </label>

              <select id="bookingTime">
                <option value="">Chọn giờ</option>
                <option value="09:00">09:00</option>
                <option value="10:00">10:00</option>
                <option value="13:30">13:30</option>
                <option value="15:00">15:00</option>
              </select>
            </div>

            <div class="form-group">
              <label>
                Ngày tư vấn <span>*</span>
              </label>

              <input
                type="date"
                id="bookingDate"
              >
            </div>

            <div class="form-group full-width">

              <label>
                Sản phẩm quan tâm <span>*</span>
              </label>

              <select id="productId">

                <option value="">
                  Chọn sản phẩm
                </option>

                ${products
                  .map(
                    (item) => `
                      <option value="${item.id}">
                        ${item.name}
                      </option>
                    `,
                  )
                  .join("")}

              </select>

            </div>

            <div class="form-group">

              <label>
                Mã AM hỗ trợ
              </label>

              <input
                type="text"
                id="amCode"
                placeholder="Nhập thông tin"
              >

            </div>

            <div class="form-group">

              <label>
                Mã môi giới
              </label>

              <input
                type="text"
                id="brokerCode"
                placeholder="Nhập thông tin"
              >

            </div>

          </form>

          <div class="consult-hotline">
            📞 18008000 nhánh 1
          </div>

          <div class="consult-actions">

            <button
              type="button"
              id="cancelConsult"
            >
              Hủy
            </button>

            <button type="button" id="submitConsult">
              Gửi yêu cầu
            </button>

          </div>

        </div>

      </div>

    </div>   

    <div id="contactModal" class="contact-modal">

      <div class="contact-box">

        <button id="closeContact" class="contact-close">
          ×
        </button>

        <div class="contact-header">
          <h2>Liên Hệ Với Chúng Tôi</h2>

          <p>
            Thông tin của bạn sẽ được đội ngũ Viettel SME phản hồi trong thời gian sớm nhất.
          </p>
        </div>

        <div class="contact-form">

          <div class="contact-row">

            <div class="contact-group">
              <label>Họ và tên *</label>

              <input
                type="text"
                id="contactName"
                value="${user ? user.name : ""}"
                placeholder="Nguyễn Văn A"
                ${user ? "readonly" : ""}
              />

            </div>

            <div class="contact-group">
              <label>Số điện thoại *</label>

              <input
                type="text"
                id="contactPhone"
                value="${user ? user.phone : ""}"
                placeholder="0123456789"
                ${user ? "readonly" : ""}
              />

            </div>

          </div>

          <div class="contact-group">
            <label>Email *</label>

              <input
                type="email"
                id="contactEmail"
                value="${user ? user.email : ""}"
                placeholder="example@gmail.com"
                ${user ? "readonly" : ""}
              />
              
          </div>

          <div class="contact-group">
            <label>Nội dung *</label>

            <textarea
              id="contactContent"
              placeholder="Nhập nội dung liên hệ..."
            ></textarea>
          </div>

          <div class="contact-actions">

            <button id="sendContact" class="send-contact">
              Gửi ngay
            </button>

            <button id="cancelContact" class="cancel-contact">
              Hủy bỏ
            </button>

          </div>

        </div>

      </div>

    </div>

    </section>
  `;
}
