function renderCategory(products, id, title) {
  return `
    <div class="service-card">

      <div class="service-header">
        <span>${title}</span>
      </div>

      <div class="service-body">

        ${products
          .filter((p) => p.category_id == id)
          .slice(0, 3)
          .map(
            (p) => `
              <a href="#/marketplace" class="service-item">

                <img
                  src="assets/images/${p.image}"
                  alt="${p.name}"
                >

                <div class="service-info">
                  <h4>${p.name}</h4>
                  <p>${p.short_description}</p>
                </div>

                <i class="fas fa-angle-right"></i>

              </a>
            `,
          )
          .join("")}

      </div>

    </div>
  `;
}

export default function LandingView(products) {
  return `
    <section class="landing-banner">

      <div class="banner-slider">

        <div class="banner-slide active">
          <img src="assets/images/banner1.png" alt="">
        </div>

        <div class="banner-slide">
          <img src="assets/images/banner2.png" alt="">
        </div>

        <button class="banner-prev">
          ❮
        </button>

        <button class="banner-next">
          ❯
        </button>

        <div class="banner-dots">

          <span class="dot active" data-index="0"></span>

          <span class="dot" data-index="1"></span>

        </div>

      </div>

    </section>

    <section class="landing-intro">

        <div class="section-title">

            <h2>Viettel SVE đồng hành cùng doanh nghiệp</h2>

            <p>
                Cung cấp hệ sinh thái giải pháp chuyển đổi số toàn diện,
                giúp doanh nghiệp tối ưu vận hành, nâng cao hiệu quả kinh doanh
                và phát triển bền vững.
            </p>

        </div>

        <div class="intro-grid">

            <div class="intro-card">

                <i class="fas fa-network-wired"></i>

                <h3>Giải pháp toàn diện</h3>

                    <p>
                        Cung cấp hệ sinh thái chuyển đổi số với đa dạng sản phẩm và dịch vụ,
                        đáp ứng nhu cầu quản lý, vận hành và phát triển cho mọi quy mô doanh nghiệp.
                    </p>

            </div>

            <div class="intro-card">

                <i class="fas fa-shield-alt"></i>

                <h3>An toàn - Bảo mật</h3>

                    <p>
                        Ứng dụng công nghệ hiện đại cùng hạ tầng đạt tiêu chuẩn Viettel,
                        đảm bảo dữ liệu doanh nghiệp luôn được bảo vệ an toàn, ổn định và tin cậy.
                    </p>

            </div>

            <div class="intro-card">

                <i class="fas fa-headset"></i>

                <h3>Hỗ trợ 24/7</h3>

                    <p>
                        Đội ngũ chuyên gia và kỹ thuật viên luôn sẵn sàng hỗ trợ, tư vấn,
                        giải đáp và đồng hành cùng doanh nghiệp trong suốt quá trình sử dụng dịch vụ.
                    </p>

            </div>

        </div>

    </section>

    <section class="landing-services">

        <div class="service-container">

            <h2 class="landing-title">

                DỊCH VỤ
                <span>CHẤT LƯỢNG</span>

            </h2>

            <div class="service-grid">

                ${renderCategory(products, 1, "Sản phẩm thiết yếu")}

                ${renderCategory(products, 2, "Quản trị doanh nghiệp")}

                ${renderCategory(products, 3, "Sản phẩm chuyên ngành")}

                ${renderCategory(products, 4, "Internet & Viễn thông")}

            </div>

            <div class="service-more">

                <a href="#/marketplace">

                    Xem thêm tại Chợ ứng dụng

                    <i class="fas fa-arrow-right"></i>

                </a>

            </div>

        </div>

    </section>

    <section class="landing-why">

        <div class="why-container">

            <!-- Lý do -->

            <div class="why-box">

                <h2>

                    VÌ SAO CHỌN
                    <span>SVE</span>
                    CỦA VIETTEL?

                </h2>

                <p class="why-desc">

                    Đồng hành cùng doanh nghiệp trên hành trình chuyển đổi số,
                    mang đến những giải pháp công nghệ toàn diện và hiệu quả.

                </p>

                <div class="why-grid">

                    <div class="why-card">

                        <i class="fas fa-shield-alt"></i>

                        <h3>Bảo mật hàng đầu</h3>

                            <p>
                                Hạ tầng đạt tiêu chuẩn bảo mật của Viettel, giúp bảo vệ dữ liệu
                                doanh nghiệp an toàn trước các nguy cơ tấn công mạng và rò rỉ thông tin.
                            </p>


                    </div>

                    <div class="why-card">

                        <i class="fas fa-layer-group"></i>

                        <h3>Hệ sinh thái đa dạng</h3>

                            <p>
                                Cung cấp hơn 100 giải pháp số từ quản trị, bán hàng, kế toán,
                                hóa đơn điện tử đến chữ ký số đáp ứng nhiều lĩnh vực kinh doanh.
                            </p>

                    </div>

                    <div class="why-card">

                        <i class="fas fa-headset"></i>

                        <h3>Hỗ trợ 24/7</h3>

                            <p>
                                Đội ngũ chuyên gia Viettel luôn sẵn sàng tư vấn, hỗ trợ kỹ thuật
                                và đồng hành cùng doanh nghiệp trong suốt quá trình sử dụng.
                            </p>

                    </div>

                </div>

            </div>

            <!-- Video -->

            <div class="video-box">

                <div class="video-card">

                    <iframe
                        src="https://www.youtube-nocookie.com/embed/lcONWHcvE08?controls=1&rel=0"
                        title="Viettel"
                        allowfullscreen>
                    </iframe>

                </div>

            </div>

        </div>

    </section>

    <section class="landing-news">

        <div class="news-container">

            <div class="news-header">

                <h2>
                    BẢN TIN <span>NỔI BẬT</span>
                </h2>

                <a href="#/news" class="news-all">
                    Xem tất cả
                    <i class="fas fa-arrow-right"></i>
                </a>

            </div>

            <div class="news-wrapper">
                <div class="news-grid" id="newsGrid">

                    <a href="#/news" class="news-card">

                        <img src="assets/images/af468094-f2d5-4532-8f82-bbb634f2adaa.png" alt="">

                        <div class="news-content">

                            <span>26/05/2026</span>

                            <h3>
                                Viettel triển khai ưu đãi Internet tốc độ cao toàn quốc
                            </h3>

                        </div>

                    </a>

                    <a href="#/promotion" class="news-card">

                        <img src="assets/images/b97d1831-4911-4283-9972-db733ad8217a.png" alt="">

                        <div class="news-content">

                            <span>20/05/2026</span>

                            <h3>
                                Chương trình ưu đãi dành cho doanh nghiệp mới
                            </h3>

                        </div>

                    </a>

                    <a href="#/discover" class="news-card">

                        <img src="assets/images/50469a17-f7d5-4a41-b7f5-0971e5dc0df3.png" alt="">

                        <div class="news-content">

                            <span>15/05/2026</span>

                            <h3>
                                Khám phá hệ sinh thái chuyển đổi số Viettel SVE
                            </h3>

                        </div>

                    </a>

                    <a href="#/about" class="news-card">

                        <img src="assets/images/8375ee1a-9c18-44cc-bd93-5b6c1c0122c6.png" alt="">

                        <div class="news-content">

                            <span>10/05/2026</span>

                            <h3>
                                Viettel đồng hành cùng doanh nghiệp trong kỷ nguyên số
                            </h3>

                        </div>

                    </a>

                    <!-- Nhân đôi để scroll -->
                    <a href="#/news" class="news-card">

                        <img src="assets/images/af468094-f2d5-4532-8f82-bbb634f2adaa.png" alt="">

                        <div class="news-content">

                            <span>26/05/2026</span>

                            <h3>
                                Viettel triển khai ưu đãi Internet tốc độ cao toàn quốc
                            </h3>

                        </div>

                    </a>

                    <a href="#/promotion" class="news-card">

                        <img src="assets/images/b97d1831-4911-4283-9972-db733ad8217a.png" alt="">

                        <div class="news-content">

                            <span>20/05/2026</span>

                            <h3>
                                Chương trình ưu đãi dành cho doanh nghiệp mới
                            </h3>

                        </div>

                    </a>

                    <a href="#/discover" class="news-card">

                        <img src="assets/images/50469a17-f7d5-4a41-b7f5-0971e5dc0df3.png" alt="">

                        <div class="news-content">

                            <span>15/05/2026</span>

                            <h3>
                                Khám phá hệ sinh thái chuyển đổi số Viettel SVE
                            </h3>

                        </div>

                    </a>

                    <a href="#/about" class="news-card">

                        <img src="assets/images/8375ee1a-9c18-44cc-bd93-5b6c1c0122c6.png" alt="">

                        <div class="news-content">

                            <span>10/05/2026</span>

                            <h3>
                                Viettel đồng hành cùng doanh nghiệp trong kỷ nguyên số
                            </h3>

                        </div>

                    </a>

                </div>
            </div>

        </div>

    </section>


  `;
}
