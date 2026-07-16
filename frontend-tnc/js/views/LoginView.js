export default function LoginView() {
  return `
    <div class="auth-container">

      <div class="auth-card">

        <h2>Đăng nhập</h2>

        <div class="form-group">
          <label>Số điện thoại</label>

          <input
            type="text"
            id="loginPhone"
            placeholder="Nhập số điện thoại"
          >
        </div>

        <div class="form-group">
          <label>Mật khẩu</label>

          <div class="password-group">

            <input
              type="password"
              id="loginPassword"
              placeholder="Nhập mật khẩu"
            >

            <i
              class="fa-regular fa-eye toggle-password"
              data-target="loginPassword"
            ></i>

          </div>

        </div>

        <button id="loginBtn">
          Đăng nhập
        </button>

        <p class="auth-link">
          Chưa có tài khoản?
          <a href="#/register">
            Đăng ký ngay
          </a>
        </p>

      </div>

    </div>
  `;
}
