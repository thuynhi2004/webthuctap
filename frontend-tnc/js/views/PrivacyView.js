export default function PrivacyView() {
  return `

    <main class="privacy-page">
          <!-- HERO -->
      <section class="privacy-hero">
      
        <div class="privacy-hero-content">
          <div class="hero-tags">
            <div class="privacy-tag">
              <i class="fas fa-shield-halved"></i>
              Chính sách bảo mật
            </div>
          </div>

          <h1>Bảo Mật Thông Tin Khách Hàng</h1>

          <p>
            Viettel Telecom cam kết bảo vệ tuyệt đối dữ liệu cá nhân, thông tin
            giao dịch và quyền riêng tư của khách hàng trên toàn bộ hệ sinh thái
            số. Chúng tôi áp dụng các công nghệ bảo mật hiện đại nhằm đảm bảo an
            toàn dữ liệu trong mọi trải nghiệm sử dụng dịch vụ.
          </p>
        </div>
      </section>

      <!-- FLOATING CARDS -->
      <section class="privacy-highlight">
        <div class="highlight-card">
          <div class="highlight-icon">
            <i class="fas fa-lock"></i>
          </div>

          <h3>Mã hóa dữ liệu</h3>

          <p>
            Toàn bộ thông tin khách hàng được mã hóa và bảo vệ bằng các tiêu
            chuẩn bảo mật tiên tiến.
          </p>
        </div>

        <div class="highlight-card">
          <div class="highlight-icon">
            <i class="fas fa-user-shield"></i>
          </div>

          <h3>Bảo vệ quyền riêng tư</h3>

          <p>
            Viettel cam kết không chia sẻ thông tin cá nhân khi chưa có sự đồng
            ý của khách hàng.
          </p>
        </div>

        <div class="highlight-card">
          <div class="highlight-icon">
            <i class="fas fa-server"></i>
          </div>

          <h3>Hạ tầng an toàn</h3>

          <p>
            Hệ thống máy chủ và trung tâm dữ liệu được giám sát 24/7 với nhiều
            lớp bảo vệ hiện đại.
          </p>
        </div>
      </section>

      <!-- CONTENT -->
      <section class="privacy-container">
        <div class="privacy-grid">
          <!-- SIDEBAR -->
          <aside class="privacy-sidebar">
            <div class="sidebar-box">
              <h3>Danh mục chính</h3>

              <div class="sidebar-links">
                <a href="#/faq">
                  <i class="fas fa-circle-question"></i>
                  Câu hỏi thường gặp
                </a>

                <a href="#/privacy-policy">
                  <i class="fas fa-shield-halved"></i>
                  Chính sách bảo mật
                </a>

                <a href="#/stores">
                  <i class="fas fa-shop"></i>
                  Cửa hàng Viettel
                </a>
              </div>
            </div>
          </aside>

          <!-- MAIN CONTENT -->
          <div class="privacy-content">
            <!-- SECTION 1 -->
            <div class="privacy-section">
              <h2>
                <i class="fas fa-shield-halved"></i>
                Cam kết bảo mật thông tin
              </h2>

              <p>
                Viettel Telecom luôn coi trọng việc bảo vệ thông tin cá nhân của
                khách hàng trong quá trình sử dụng các dịch vụ Internet cáp
                quang, di động 5G, TV360 và hệ sinh thái số Viettel.
              </p>

              <p>
                Chúng tôi cam kết áp dụng đầy đủ các biện pháp kỹ thuật và quản
                lý nhằm đảm bảo an toàn dữ liệu, ngăn chặn truy cập trái phép,
                rò rỉ hoặc sử dụng sai mục đích.
              </p>

              <div class="info-box">
                <strong>Lưu ý:</strong>
                Mọi dữ liệu khách hàng đều được lưu trữ trên hệ thống bảo mật
                nhiều lớp đạt tiêu chuẩn an toàn thông tin hiện đại.
              </div>
            </div>

            <!-- SECTION 2 -->
            <div class="privacy-section">
              <h2>
                <i class="fas fa-database"></i>
                Thông tin được thu thập
              </h2>

              <p>
                Trong quá trình đăng ký và sử dụng dịch vụ, Viettel có thể thu
                thập một số thông tin cần thiết nhằm hỗ trợ khách hàng tốt hơn.
              </p>

              <div class="privacy-list">
                <!-- ITEM 1 -->
                <div class="item accordion-item">
                  <div class="accordion-header">
                    <div class="accordion-title">
                      <i class="fas fa-user"></i>

                      <div>
                        <h4>Thông tin cá nhân</h4>

                        <p>
                          Bao gồm họ tên, số điện thoại, email và thông tin định
                          danh.
                        </p>
                      </div>
                    </div>

                    <button class="accordion-btn">
                      <i class="fas fa-chevron-down"></i>
                    </button>
                  </div>

                  <div class="accordion-content">
                    <p>
                      Thông tin cá nhân được sử dụng nhằm xác minh thuê bao, hỗ
                      trợ đăng ký dịch vụ và chăm sóc khách hàng hiệu quả hơn.
                    </p>
                  </div>
                </div>

                <!-- ITEM 2 -->
                <div class="item accordion-item">
                  <div class="accordion-header">
                    <div class="accordion-title">
                      <i class="fas fa-location-dot"></i>

                      <div>
                        <h4>Thông tin vị trí</h4>

                        <p>
                          Hỗ trợ tối ưu vùng phủ sóng và cải thiện chất lượng
                          dịch vụ.
                        </p>
                      </div>
                    </div>

                    <button class="accordion-btn">
                      <i class="fas fa-chevron-down"></i>
                    </button>
                  </div>

                  <div class="accordion-content">
                    <p>
                      Dữ liệu vị trí giúp Viettel tối ưu tốc độ kết nối, nâng
                      cao chất lượng Internet và hỗ trợ các dịch vụ theo khu
                      vực.
                    </p>
                  </div>
                </div>

                <!-- ITEM 3 -->
                <div class="item accordion-item">
                  <div class="accordion-header">
                    <div class="accordion-title">
                      <i class="fas fa-credit-card"></i>

                      <div>
                        <h4>Dữ liệu thanh toán</h4>

                        <p>
                          Hỗ trợ xử lý giao dịch và quản lý hóa đơn điện tử an
                          toàn.
                        </p>
                      </div>
                    </div>

                    <button class="accordion-btn">
                      <i class="fas fa-chevron-down"></i>
                    </button>
                  </div>

                  <div class="accordion-content">
                    <p>
                      Thông tin thanh toán được bảo mật theo tiêu chuẩn nhằm đảm
                      bảo an toàn cho giao dịch trực tuyến của khách hàng.
                    </p>
                  </div>
                </div>

                <!-- ITEM 4 -->
                <div class="item accordion-item">
                  <div class="accordion-header">
                    <div class="accordion-title">
                      <i class="fas fa-clock-rotate-left"></i>

                      <div>
                        <h4>Lịch sử sử dụng</h4>

                        <p>
                          Nhằm cá nhân hóa trải nghiệm và nâng cao chất lượng
                          phục vụ.
                        </p>
                      </div>
                    </div>

                    <button class="accordion-btn">
                      <i class="fas fa-chevron-down"></i>
                    </button>
                  </div>

                  <div class="accordion-content">
                    <p>
                      Hệ thống ghi nhận lịch sử sử dụng để hỗ trợ chăm sóc khách
                      hàng và đề xuất các gói dịch vụ phù hợp hơn.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <!-- SECTION: BẢO VỆ DỮ LIỆU -->
            <div class="privacy-section">
              <h2>
                <i class="fas fa-shield-halved"></i>
                Biện pháp bảo vệ dữ liệu
              </h2>

              <p>
                Viettel Telecom áp dụng nhiều giải pháp nhằm bảo vệ dữ liệu và
                đảm bảo an toàn thông tin khách hàng.
              </p>

              <div class="privacy-list">
                <!-- ITEM 1 -->
                <div class="item accordion-item">
                  <div class="accordion-header">
                    <div class="accordion-title">
                      <i class="fas fa-fingerprint"></i>

                      <div>
                        <h4>Xác thực đa lớp</h4>

                        <p>
                          Áp dụng OTP và xác thực bảo mật nâng cao cho tài
                          khoản.
                        </p>
                      </div>
                    </div>

                    <button class="accordion-btn">
                      <i class="fas fa-chevron-down"></i>
                    </button>
                  </div>

                  <div class="accordion-content">
                    <p>
                      Viettel triển khai cơ chế xác thực nhiều lớp như OTP, mã
                      xác minh và đăng nhập bảo mật nhằm tăng cường an toàn tài
                      khoản và hạn chế truy cập trái phép.
                    </p>
                  </div>
                </div>

                <!-- ITEM 2 -->
                <div class="item accordion-item">
                  <div class="accordion-header">
                    <div class="accordion-title">
                      <i class="fas fa-user-shield"></i>

                      <div>
                        <h4>Kiểm soát truy cập</h4>

                        <p>
                          Giới hạn quyền truy cập đối với dữ liệu người dùng.
                        </p>
                      </div>
                    </div>

                    <button class="accordion-btn">
                      <i class="fas fa-chevron-down"></i>
                    </button>
                  </div>

                  <div class="accordion-content">
                    <p>
                      Chỉ các bộ phận có thẩm quyền mới được phép tiếp cận dữ
                      liệu nhằm đảm bảo tính bảo mật cao nhất.
                    </p>
                  </div>
                </div>

                <!-- ITEM 3 -->
                <div class="item accordion-item">
                  <div class="accordion-header">
                    <div class="accordion-title">
                      <i class="fas fa-server"></i>

                      <div>
                        <h4>Trung tâm dữ liệu</h4>

                        <p>
                          Hệ thống máy chủ được giám sát và sao lưu thường
                          xuyên.
                        </p>
                      </div>
                    </div>

                    <button class="accordion-btn">
                      <i class="fas fa-chevron-down"></i>
                    </button>
                  </div>

                  <div class="accordion-content">
                    <p>
                      Trung tâm dữ liệu đạt tiêu chuẩn hiện đại, hỗ trợ bảo vệ
                      thông tin và hạn chế tối đa nguy cơ mất dữ liệu.
                    </p>
                  </div>
                </div>

                <!-- ITEM 4 -->
                <div class="item accordion-item">
                  <div class="accordion-header">
                    <div class="accordion-title">
                      <i class="fas fa-triangle-exclamation"></i>

                      <div>
                        <h4>Phát hiện rủi ro</h4>

                        <p>
                          Theo dõi và cảnh báo các truy cập bất thường trên hệ
                          thống.
                        </p>
                      </div>
                    </div>

                    <button class="accordion-btn">
                      <i class="fas fa-chevron-down"></i>
                    </button>
                  </div>

                  <div class="accordion-content">
                    <p>
                      Hệ thống bảo mật tự động hỗ trợ phát hiện hành vi đáng ngờ
                      nhằm bảo vệ tài khoản và dữ liệu người dùng.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <!-- CONTACT -->
            <div class="privacy-contact-box">
              <h3>Liên hệ hỗ trợ bảo mật</h3>

              <p>
                Nếu phát hiện bất kỳ vấn đề liên quan đến bảo mật thông tin hoặc
                cần hỗ trợ, quý khách vui lòng liên hệ Viettel Telecom để được
                hỗ trợ nhanh chóng.
              </p>

              <div class="contact-info">
                <div class="contact-item">
                  <i class="fas fa-phone"></i>

                  <h4>Hotline</h4>

                  <p>1800 8168</p>
                </div>

                <div class="contact-item">
                  <i class="fas fa-envelope"></i>

                  <h4>Email</h4>

                  <p>support@vietteltelecom.vn</p>
                </div>

                <div class="contact-item">
                  <i class="fas fa-headset"></i>

                  <h4>Hỗ trợ 24/7</h4>

                  <p>Sẵn sàng hỗ trợ mọi lúc</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

    </main>
  `;
}
