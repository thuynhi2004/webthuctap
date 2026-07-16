function getBookingNote(item) {
  if (item.status === "pending") {
    return `<span class="status-pending">
      Chờ nhân viên xác nhận lịch tư vấn
    </span>`;
  }

  if (item.status === "rejected") {
    return `<span class="status-cancel">
      Lịch tư vấn đã bị từ chối
    </span>`;
  }

  // Chỉ xử lý khi đã xác nhận
  const bookingDateTime = new Date(`${item.booking_date}T${item.booking_time}`);

  const now = new Date();

  const diff = bookingDateTime - now;

  const minutes = Math.floor(diff / 60000);

  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;

  if (minutes > 60) {
    return `
      <span class="status-success">
        Đã xác nhận. Buổi tư vấn còn ${hours} giờ ${mins} phút nữa.
      </span>
    `;
  }

  if (minutes >= 0) {
    return `<span style="color:#ff9800;font-weight:600">
      🔔 Buổi tư vấn sẽ bắt đầu sau ${minutes} phút
    </span>`;
  }

  return `<span style="color:#666;font-weight:600">
    ✅ Buổi tư vấn đã kết thúc
  </span>`;
}

export default function ProfileView(
  user,
  currentTab = "order",
  orders = [],
  contacts = [],
  reviews = [],
  bookings = [],
) {
  return `
    <div class="profile-container">

      <div class="profile-sidebar">

        <div class="profile-user">
          <i class="fa-solid fa-user"></i>

          <h3>${user.name}</h3>

        </div>

        <button
          class="profile-tab ${currentTab === "profile" ? "active" : ""}"
          data-tab="profile">

          <i class="fa-solid fa-user"></i>
          Hồ sơ cá nhân
        </button>

        <button
          class="profile-tab ${currentTab === "order" ? "active" : ""}"
          data-tab="order">
          <i class="fa-solid fa-cart-shopping"></i>
          Đơn hàng
        </button>

        <button
          class="profile-tab ${currentTab === "contact" ? "active" : ""}"
          data-tab="contact">
          <i class="fa-solid fa-comments"></i>
          Liên hệ
        </button>

        <button
          class="profile-tab ${currentTab === "review" ? "active" : ""}"
          data-tab="review">
          <i class="fa-solid fa-star"></i>
          Đánh giá
        </button>

        <button
          class="profile-tab ${currentTab === "booking" ? "active" : ""}"
          data-tab="booking">

          <i class="fa-solid fa-calendar-check"></i>
          Đặt lịch

        </button>

      </div>

      <div class="profile-content">

        ${
          currentTab === "profile"
            ? `
        <h2>Hồ sơ cá nhân</h2>

        <div class="profile-info-card">

            <div class="profile-form">

                <div class="profile-input">

                    <label>Họ và tên</label>

                    <input
                        type="text"
                        value="${user.name}"
                        readonly
                    >

                </div>

                <div class="profile-input">

                    <label>Email</label>

                    <input
                        type="email"
                        value="${user.email}"
                        readonly
                    >

                </div>

                <div class="profile-input">

                    <label>Số điện thoại</label>

                    <input
                        type="text"
                        value="${user.phone}"
                        readonly
                    >

                </div>

                <div class="profile-input">

                    <label>Loại tài khoản</label>

                    <input
                        type="text"
                        value="Khách hàng"
                        readonly
                    >

                </div>

            </div>

        </div>


        <div class="change-password-card">

            <h3>Đổi mật khẩu</h3>

            <div class="password-grid">

              <div class="password-input">

                <input
                  type="password"
                  id="oldPassword"
                  placeholder="Mật khẩu hiện tại"
                >

                <i
                  class="fa-regular fa-eye toggle-password"
                  data-target="oldPassword">
                </i>

              </div>

              <div class="password-input">

                <input
                  type="password"
                  id="newPassword"
                  placeholder="Mật khẩu mới"
                >

                <i
                  class="fa-regular fa-eye toggle-password"
                  data-target="newPassword">
                </i>

              </div>

              <div class="password-input">

                <input
                  type="password"
                  id="confirmPassword"
                  placeholder="Nhập lại mật khẩu"
                >

                <i
                  class="fa-regular fa-eye toggle-password"
                  data-target="confirmPassword">
                </i>

              </div>

            </div>

            <button
                id="changePasswordBtn"
                class="change-password-btn">

                Đổi mật khẩu

            </button>

        </div>

        `
            : ""
        }

        ${
          currentTab === "order"
            ? `
              <h2>Đơn hàng của bạn</h2>

              <div class="profile-table">
                <table>
                  <thead>
                    <tr>
                      <th>Mã đơn</th>
                      <th>Tổng tiền</th>
                      <th>Trạng thái</th>
                    </tr>
                  </thead>

                  <tbody>
                    ${
                      orders.length
                        ? orders
                            .map(
                              (item) => `
                              <tr>
                                <td>#${item.id}</td>
                                <td>${item.total}</td>
                                <td>${item.status}</td>
                              </tr>
                            `,
                            )
                            .join("")
                        : `
                            <tr>
                              <td colspan="3">
                                Chưa có đơn hàng
                              </td>
                            </tr>
                          `
                    }
                  </tbody>
                </table>
              </div>
            `
            : ""
        }

        ${
          currentTab === "contact"
            ? `
            <h2>Liên hệ của bạn</h2>

            <div class="profile-table">

                <table>

                <thead>
                    <tr>
                    <th>Nội dung liên hệ</th>
                    <th>Trạng thái</th>
                    <th>Phản hồi</th>
                    <th>Ngày liên hệ</th>
                    </tr>
                </thead>

                <tbody>
                    ${
                      contacts.length
                        ? contacts
                            .map(
                              (item) => `
                            <tr>

                            <td>
                                <div class="contact-content">
                                ${item.content}
                                </div>
                            </td>

                            <td>
                                ${
                                  item.status === "pending"
                                    ? `<span class="status-pending">Chờ phản hồi</span>`
                                    : `<span class="status-success">Đã phản hồi</span>`
                                }
                            </td>

                            <td>
                                ${
                                  item.reply
                                    ? `
                                    <div class="reply-box">
                                        ${item.reply}
                                    </div>
                                    `
                                    : `
                                    <span class="reply-empty">
                                        Chưa có phản hồi
                                    </span>
                                    `
                                }
                            </td>

                            <td>
                                <div class="contact-date">
                                ${item.created_at.replace(" ", "<br>")}
                                </div>
                            </td>

                            </tr>
                            `,
                            )
                            .join("")
                        : `
                            <tr>
                            <td colspan="4">
                                Chưa có liên hệ nào.
                            </td>
                            </tr>
                        `
                    }
                </tbody>

                </table>

            </div>
            `
            : ""
        }

        ${
          currentTab === "review"
            ? `
              <h2>Đánh giá của bạn</h2>

              <div class="profile-table">

                <table>

                  <thead>
                    <tr>
                      <th>Sản phẩm</th>
                      <th>Số sao</th>
                      <th>Nội dung đánh giá</th>
                      <th>Ngày đánh giá</th>
                    </tr>
                  </thead>

                  <tbody>

                    ${
                      reviews.length
                        ? reviews
                            .map(
                              (item) => `
                                <tr>

                                  <td>
                                    <div class="booking-product"">
                                      ${item.product_name}
                                    </div>
                                  </td>

                                  <td>
                                    <div class="review-rating">
                                      ${"⭐".repeat(item.rating)}
                                    </div>
                                  </td>

                                  <td>
                                    <div class="contact-content">
                                      ${item.content}
                                    </div>
                                  </td>

                                  <td>
                                    <div class="contact-date">
                                      ${item.created_at.replace(" ", "<br>")}
                                    </div>
                                  </td>

                                </tr>
                              `,
                            )
                            .join("")
                        : `
                            <tr>
                              <td colspan="4">
                                Chưa có đánh giá nào.
                              </td>
                            </tr>
                          `
                    }

                  </tbody>

                </table>

              </div>
            `
            : ""
        }

        ${
          currentTab === "booking"
            ? `
              <h2>Lịch tư vấn của bạn</h2>

              <div class="profile-table">

                <table>

                  <thead>
                    <tr>
                      <th>Sản phẩm</th>
                      <th>Ngày giờ tư vấn</th>
                      <th>Trạng thái</th>
                      <th>Ghi chú</th>
                    </tr>
                  </thead>

                  <tbody>

                    ${
                      bookings.length
                        ? bookings
                            .map(
                              (item) => `
                                <tr>

                                  <td>
                                    <div class="booking-product">
                                      ${item.product_name}
                                    </div>
                                  </td>

                                  <td>
                                    <div class="booking-time">
                                      ${item.booking_date}<br>
                                      ${item.booking_time}
                                    </div>
                                  </td>

                                  <td>
                                    ${
                                      item.status === "pending"
                                        ? `<span class="status-pending">Chờ xác nhận</span>`
                                        : item.status === "approved"
                                          ? `<span class="status-success">Đã xác nhận</span>`
                                          : `<span class="status-cancel">Đã từ chối</span>`
                                    }
                                  </td>

                                  <td>
                                    <div class="booking-note">
                                        ${item.note ? item.note : getBookingNote(item)}
                                    </div>
                                  </td>

                                </tr>
                              `,
                            )
                            .join("")
                        : `
                            <tr>
                              <td colspan="4">
                                Chưa có lịch tư vấn nào.
                              </td>
                            </tr>
                          `
                    }

                  </tbody>

                </table>

              </div>
            `
            : ""
        }

      </div>

    </div>
  `;
}
