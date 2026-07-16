export default function FAQView() {
  return `
    <main class="faq-page">

      <!-- HERO -->
      <section class="faq-hero">
        <div class="faq-hero-content">

          <div class="hero-tags">
            <span class="faq-tag">
              <i class="fas fa-headset"></i>
              Hỗ trợ khách hàng
            </span>
          </div>

          <h1>Câu hỏi thường gặp</h1>

          <p>
            Giải đáp nhanh những thắc mắc về các giải pháp số dành cho doanh nghiệp
            của Viettel SME.
          </p>

        </div>
      </section>

      <!-- CATEGORY -->
      <section class="faq-category">

        <button class="category-btn active" data-target="essential">
          <i class="fas fa-box"></i>
          Sản phẩm thiết yếu
        </button>

        <button class="category-btn" data-target="business">
          <i class="fas fa-building"></i>
          Quản trị doanh nghiệp
        </button>

        <button class="category-btn" data-target="industry">
          <i class="fas fa-industry"></i>
          Sản phẩm chuyển ngành
        </button>

      </section>

      <!-- TAB 1 -->
      <section class="faq-container faq-content active" id="essential">

        <div class="faq-item active">
          <button class="faq-question">
            <span>1. Làm thế nào để đăng ký dịch vụ của Viettel SME?</span>
            <i class="fas fa-chevron-down"></i>
          </button>

          <div class="faq-answer">
            <p>
              Khách hàng có thể đăng ký trực tuyến trên website hoặc để lại
              thông tin để nhân viên Viettel liên hệ tư vấn.
            </p>
          </div>
        </div>

        <div class="faq-item">
          <button class="faq-question">
            <span>2. Internet doanh nghiệp được lắp đặt trong bao lâu?</span>
            <i class="fas fa-chevron-down"></i>
          </button>

          <div class="faq-answer">
            <p>
              Thông thường Viettel sẽ khảo sát và triển khai trong vòng
              24 - 48 giờ tùy khu vực.
            </p>
          </div>
        </div>

        <div class="faq-item">
          <button class="faq-question">
            <span>3. Tôi có thể kiểm tra và quản lý dịch vụ ở đâu?</span>
            <i class="fas fa-chevron-down"></i>
          </button>

          <div class="faq-answer">
            <p>
              Khách hàng có thể quản lý dịch vụ thông qua ứng dụng My Viettel
              hoặc cổng quản trị dành cho doanh nghiệp.
            </p>
          </div>
        </div>

        <div class="faq-item">
          <button class="faq-question">
            <span>4. Viettel có hỗ trợ kỹ thuật ngoài giờ hành chính không?</span>
            <i class="fas fa-chevron-down"></i>
          </button>

          <div class="faq-answer">
            <p>
              Có. Đội ngũ kỹ thuật hỗ trợ 24/7 qua tổng đài và các kênh chăm sóc
              khách hàng.
            </p>
          </div>
        </div>

        <div class="faq-item">
          <button class="faq-question">
            <span>5. Tôi có thể thanh toán dịch vụ trực tuyến không?</span>
            <i class="fas fa-chevron-down"></i>
          </button>

          <div class="faq-answer">
            <p>
              Có thể thanh toán qua My Viettel, ngân hàng điện tử hoặc ví điện tử.
            </p>
          </div>
        </div>

      </section>

      <!-- TAB 2 -->
      <section class="faq-container faq-content" id="business">

        <div class="faq-item active">
          <button class="faq-question">
            <span>1. Giải pháp quản trị doanh nghiệp của Viettel gồm những gì?</span>
            <i class="fas fa-chevron-down"></i>
          </button>

          <div class="faq-answer">
            <p>
              Bao gồm hóa đơn điện tử, chữ ký số, quản lý nhân sự,
              quản lý bán hàng và nhiều nền tảng chuyển đổi số khác.
            </p>
          </div>
        </div>

        <div class="faq-item">
          <button class="faq-question">
            <span>2. Doanh nghiệp nhỏ có sử dụng được không?</span>
            <i class="fas fa-chevron-down"></i>
          </button>

          <div class="faq-answer">
            <p>
              Hoàn toàn được. Các giải pháp được thiết kế phù hợp từ doanh nghiệp
              nhỏ đến tập đoàn lớn.
            </p>
          </div>
        </div>

        <div class="faq-item">
          <button class="faq-question">
            <span>3. Có được dùng thử trước khi đăng ký không?</span>
            <i class="fas fa-chevron-down"></i>
          </button>

          <div class="faq-answer">
            <p>
              Một số giải pháp hỗ trợ dùng thử miễn phí trong thời gian nhất định.
            </p>
          </div>
        </div>

        <div class="faq-item">
          <button class="faq-question">
            <span>4. Dữ liệu doanh nghiệp có được bảo mật không?</span>
            <i class="fas fa-chevron-down"></i>
          </button>

          <div class="faq-answer">
            <p>
              Viettel áp dụng nhiều tiêu chuẩn bảo mật hiện đại nhằm đảm bảo
              an toàn dữ liệu khách hàng.
            </p>
          </div>
        </div>

        <div class="faq-item">
          <button class="faq-question">
            <span>5. Có hỗ trợ đào tạo sử dụng hệ thống không?</span>
            <i class="fas fa-chevron-down"></i>
          </button>

          <div class="faq-answer">
            <p>
              Có. Đội ngũ Viettel sẽ hướng dẫn sử dụng và hỗ trợ trong suốt quá
              trình triển khai.
            </p>
          </div>
        </div>

      </section>

      <!-- TAB 3 -->
      <section class="faq-container faq-content" id="industry">

        <div class="faq-item active">
          <button class="faq-question">
            <span>1. Sản phẩm chuyển ngành là gì?</span>
            <i class="fas fa-chevron-down"></i>
          </button>

          <div class="faq-answer">
            <p>
              Là các giải pháp số được thiết kế riêng cho từng lĩnh vực như
              giáo dục, y tế, giao thông, bán lẻ và sản xuất.
            </p>
          </div>
        </div>

        <div class="faq-item">
          <button class="faq-question">
            <span>2. Doanh nghiệp có thể yêu cầu tư vấn giải pháp riêng không?</span>
            <i class="fas fa-chevron-down"></i>
          </button>

          <div class="faq-answer">
            <p>
              Có. Viettel sẽ khảo sát nhu cầu và xây dựng giải pháp phù hợp với
              từng ngành nghề.
            </p>
          </div>
        </div>

        <div class="faq-item">
          <button class="faq-question">
            <span>3. Có thể tích hợp với hệ thống đang sử dụng không?</span>
            <i class="fas fa-chevron-down"></i>
          </button>

          <div class="faq-answer">
            <p>
              Hầu hết các giải pháp đều hỗ trợ tích hợp với hệ thống hiện có
              thông qua API hoặc nền tảng kết nối.
            </p>
          </div>
        </div>

        <div class="faq-item">
          <button class="faq-question">
            <span>4. Chi phí triển khai được tính như thế nào?</span>
            <i class="fas fa-chevron-down"></i>
          </button>

          <div class="faq-answer">
            <p>
              Chi phí phụ thuộc vào quy mô doanh nghiệp và các tính năng được lựa
              chọn.
            </p>
          </div>
        </div>

        <div class="faq-item">
          <button class="faq-question">
            <span>5. Sau khi triển khai có được bảo hành và hỗ trợ không?</span>
            <i class="fas fa-chevron-down"></i>
          </button>

          <div class="faq-answer">
            <p>
              Có. Viettel cung cấp dịch vụ bảo hành, bảo trì và hỗ trợ kỹ thuật
              xuyên suốt quá trình sử dụng.
            </p>
          </div>
        </div>

      </section>

    </main>
  `;
}
