export default function OtpView() {
  return `
    <div class="auth-container">

      <div class="auth-card">

        <h2>Xác thực OTP</h2>

        <p class="otp-text">
          Mã OTP đã được gửi đến email của bạn.
        </p>

        <div class="otp-inputs">
          <input class="otp-input" maxlength="1">
          <input class="otp-input" maxlength="1">
          <input class="otp-input" maxlength="1">
          <input class="otp-input" maxlength="1">
          <input class="otp-input" maxlength="1">
          <input class="otp-input" maxlength="1">
        </div>

        <button id="verifyBtn">
          Xác nhận
        </button>

      </div>

    </div>
  `;
}
