export default function RegisterView() {
  return `
    <div class="auth-container">

      <div class="auth-card">

        <h2>Đăng ký tài khoản</h2>

        <div class="form-group">
          <label>Họ và tên</label>

          <input
            type="text"
            id="name"
            placeholder="Nhập họ và tên"
          >
        </div>

        <div class="form-group">
          <label>Email</label>
          <input
            type="email"
            id="email"
            placeholder="Nhập email"
          >
        </div>

        <div class="form-group">
          <label>Số điện thoại</label>
          <input
            type="text"
            id="phone"
            placeholder="Nhập số điện thoại"
          >
        </div>

        <div class="form-group">
          <label>Mật khẩu</label>

          <div class="password-group">

            <input
              type="password"
              id="password"
              placeholder="Nhập mật khẩu"
            >

            <i
              class="fa-regular fa-eye toggle-password"
              data-target="password"
            ></i>

          </div>
        </div>

        <div class="form-group">
          <label>Xác nhận mật khẩu</label>

          <div class="password-group">

            <input
              type="password"
              id="confirmPassword"
              placeholder="Nhập lại mật khẩu"
            >

            <i
              class="fa-regular fa-eye toggle-password"
              data-target="confirmPassword"
            ></i>

          </div>
        </div>

        <button id="sendOtpBtn">
          Gửi OTP
        </button>

        <p class="auth-link">
          Đã có tài khoản?
          <a href="#/login">
            Đăng nhập ngay
          </a>
        </p>

      </div>

    </div>
  `;
}
