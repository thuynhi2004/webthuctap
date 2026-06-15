export default function Header() {
  return `
    <div class="navbar">

      <div class="logo">
        <a href="#/">
          VIETTEL SME
        </a>
      </div>

      <nav class="nav-menu">

        <a href="#/products">
          Sản phẩm
        </a>

        <a href="#/marketplace">
          Chợ ứng dụng
        </a>

        <a href="#/projects">
          Dự án tiêu biểu
        </a>

        <a href="#/booking">
          Đặt lịch tư vấn
        </a>

        <a href="#/contact">
          Liên hệ
        </a>

      </nav>

      <div class="nav-actions">

        <button class="search-btn">
          <i class="fa-solid fa-magnifying-glass"></i>
        </button>

      </div>

    </div>
  `;
}
