export default function AboutView() {
  return `
    <main class="about-page">

      <!-- HERO -->
      <section class="about-hero">
        <div class="about-overlay"></div>

        <div class="about-content">

          <span class="about-tag">
            HỆ SINH THÁI SỐ VIETTEL
          </span>

          <h1>
            KẾT NỐI CUỘC SỐNG SỐ TOÀN DIỆN CÙNG VIETTEL
          </h1>

          <p>
            Viettel Telecom không ngừng đổi mới để mang đến hệ sinh thái số hiện đại,
            phục vụ học tập, làm việc, giải trí và kết nối mọi lúc mọi nơi.
          </p>

          <div class="about-buttons">

            <a href="#/discover" class="about-btn-main">
              Khám phá ngay
            </a>

            <a href="#/news" class="about-btn-outline">
              <i class="fas fa-newspaper"></i>
              Xem tin tức
            </a>

          </div>

        </div>
      </section>

      <!-- GIỚI THIỆU -->
      <section class="about-intro">

        <div class="about-intro-container">

          <div class="about-image">
            <img
              src="assets/images/50469a17-f7d5-4a41-b7f5-0971e5dc0df3.png"
              alt="Giới thiệu Viettel"
            >
          </div>

          <div class="about-text">

            <span>GIỚI THIỆU</span>

            <h2>Viettel đồng hành cùng cuộc sống hiện đại</h2>

            <p>
              Viettel Telecom là doanh nghiệp viễn thông và công nghệ hàng đầu Việt Nam,
              trực thuộc Tập đoàn Công nghiệp – Viễn thông Quân đội Viettel. Với hơn
              70 triệu khách hàng, Viettel luôn tiên phong trong việc cung cấp các giải
              pháp số hiện đại, góp phần thúc đẩy chuyển đổi số quốc gia.
            </p>

            <p>
              Không chỉ phát triển hạ tầng Internet cáp quang, mạng di động 4G/5G,
              Viettel còn xây dựng hệ sinh thái số toàn diện với My Viettel, TV360,
              Cloud, AI và nhiều nền tảng phục vụ cá nhân cũng như doanh nghiệp.
            </p>

            <p>
              Lấy khách hàng làm trung tâm, Viettel không ngừng đổi mới, sáng tạo và
              ứng dụng công nghệ nhằm mang đến những trải nghiệm số thông minh,
              tiện lợi và an toàn cho mọi người.
            </p>

            <div class="about-stats">

              <div class="about-stat">
                <h3>70M+</h3>
                <span>Khách hàng</span>
              </div>

              <div class="about-stat">
                <h3>63</h3>
                <span>Tỉnh thành</span>
              </div>

              <div class="about-stat">
                <h3>24/7</h3>
                <span>Hỗ trợ</span>
              </div>

            </div>

          </div>

        </div>

      </section>

      <!-- DỊCH VỤ -->
      <section class="about-services">

        <div class="about-title">
          <span>DỊCH VỤ NỔI BẬT</span>
          <h2>Trải nghiệm công nghệ hiện đại</h2>
        </div>

        <div class="about-service-grid">

          <div class="about-service">

            <div class="about-service-icon">
              <i class="fas fa-wifi"></i>
            </div>

            <h3>Internet tốc độ cao</h3>

            <p>
              Hệ thống Internet cáp quang tốc độ cao, ổn định, đáp ứng mọi nhu cầu học
              tập, làm việc và giải trí.
            </p>

          </div>

          <div class="about-service">

            <div class="about-service-icon">
              <i class="fas fa-mobile-alt"></i>
            </div>

            <h3>Di động 5G</h3>

            <p>
              Trải nghiệm tốc độ kết nối vượt trội với mạng 5G phủ sóng rộng khắp,
              đem đến hiệu suất tối ưu.
            </p>

          </div>

          <div class="about-service">

            <div class="about-service-icon">
              <i class="fas fa-tv"></i>
            </div>

            <h3>TV360</h3>

            <p>
              Hàng nghìn bộ phim, chương trình truyền hình, thể thao và giải trí
              chất lượng cao trên mọi thiết bị.
            </p>

          </div>

        </div>

      </section>

      <!-- BANNER -->
      <section class="about-banner">

        <div class="about-banner-content">

          <h2>ỨNG DỤNG MY VIETTEL</h2>

          <p>
            Quản lý thuê bao, thanh toán hóa đơn, đăng ký gói cước và nhận hàng
            nghìn ưu đãi chỉ với vài thao tác trên điện thoại.
          </p>

          <a href="#/discover" class="about-banner-btn">
            Khám phá ngay
          </a>

        </div>

      </section>

      <!-- TIN TỨC -->
      <section class="about-news">

        <div class="about-title">
          <span>TIN TỨC MỚI</span>
          <h2>Cập nhật thông tin mới nhất</h2>
        </div>

        <div class="about-news-grid">

          <a href="#/promotion" class="about-news-card">

            <img
              src="assets/images/b97d1831-4911-4283-9972-db733ad8217a.png"
              alt="Ưu đãi"
            >

            <div class="about-news-content">
              <span>26/05/2026</span>

              <h3>
                Ưu đãi data tốc độ cao chỉ từ 15K trên My Viettel
              </h3>
            </div>

          </a>

          <a href="#/news" class="about-news-card">

            <img
              src="assets/images/af468094-f2d5-4532-8f82-bbb634f2adaa.png"
              alt="Internet Viettel"
            >

            <div class="about-news-content">
              <span>22/05/2026</span>

              <h3>
                Viettel triển khai Internet tốc độ cao trên toàn quốc
              </h3>
            </div>

          </a>

          <a href="#/discover" class="about-news-card">

            <img
              src="assets/images/8375ee1a-9c18-44cc-bd93-5b6c1c0122c6.png"
              alt="Khám phá"
            >

            <div class="about-news-content">
              <span>20/05/2026</span>

              <h3>
                Gói giải trí mới dành cho khách hàng trẻ
              </h3>
            </div>

          </a>

        </div>

      </section>

    </main>
  `;
}
