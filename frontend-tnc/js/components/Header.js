export default function Header(categories = []) {
  const user = JSON.parse(localStorage.getItem("user"));

  return `
    <div class="navbar">

      <div class="logo">
        <a href="#/">
          VIETTEL SVE
        </a>
      </div>

      <nav class="nav-menu">

        <div class="product-menu">

          <a href="javascript:void(0)" class="product-btn">
            Sản phẩm
            <i class="fa-solid fa-chevron-down"></i>
          </a>

          <div class="product-dropdown">

            <a href="#/marketplace" data-category="all">
              Tất cả sản phẩm
            </a>

            <a href="#/marketplace" data-category="1">
              Sản phẩm thiết yếu
            </a>

            <a href="#/marketplace" data-category="2">
              Quản trị doanh nghiệp
            </a>

            <a href="#/marketplace" data-category="3">
              Sản phẩm chuyên ngành
            </a>

            <a href="#/marketplace" data-category="4">
              Internet, viễn thông
            </a>

          </div>

        </div>

        <a href="#/marketplace">
          Chợ ứng dụng
        </a>

        <div class="news-menu">

          <a href="#/projects" class="news-btn">
            Tin tức sự kiện
            <i class="fa-solid fa-chevron-down"></i>
          </a>

          <div class="news-dropdown">

            <a href="#/news">
              <i class="fa-solid fa-newspaper"></i>
              Tin tức mới
            </a>

            <a href="#/promotion">
              <i class="fa-solid fa-tags"></i>
              Ưu đãi
            </a>

            <a href="#/discover">
              <i class="fa-solid fa-compass"></i>
              Khám phá
            </a>

            <a href="#/about">
              <i class="fa-solid fa-circle-info"></i>
              Giới thiệu
            </a>

          </div>

        </div>

        <a href="javascript:void(0)" id="bookingBtn">
          Đặt lịch tư vấn
        </a>

        <a href="javascript:void(0)" id="contactBtn">
          Liên hệ
        </a>

      ${
        user
          ? `
            <div class="user-menu">
              <button class="user-btn">
                <i class="fa-solid fa-user"></i>
                ${user.name}
              </button>

              <div class="dropdown-menu">

              ${
                user.role === "admin"
                  ? `
                    <a href="#/admin">
                      Trang quản trị
                    </a>
                  `
                  : user.role === "nhanvien"
                    ? `
                      <a href="#/staff">
                        Trang nhân viên
                      </a>
                    `
                    : `
                      <a href="#/profile">
                        Quản lý tài khoản
                      </a>
                    `
              }

                <a href="#" id="logoutBtn">
                  Đăng xuất
                </a>

              </div>
            </div>
          `
          : `
            <div class="nav-actions">
              <a href="#/login" class="login-btn">
                Đăng nhập
              </a>

              <a href="#/register" class="register-btn">
                Đăng ký
              </a>
            </div>
          `
      }

      </nav>

      <div class="nav-actions">

        <button class="search-btn">
          <i class="fa-solid fa-magnifying-glass"></i>
        </button>

      </div>

    </div>
  `;
}
