const tables = {
  dashboard: {
    title: "Tổng quan",
  },

  customer: {
    title: "Quản lý khách hàng",
    columns: ["ID", "Tên khách hàng", "Email", "Số điện thoại", "Thao tác"],
  },

  product: {
    title: "Quản lý sản phẩm",
    columns: ["ID", "Tên sản phẩm", "Danh mục", "Thao tác"],
  },

  product_packages: {
    title: "Quản lý gói dịch vụ",
    columns: [
      "ID",
      "Tên dịch vụ",
      "Tên sản phẩm",
      "Giá",
      "Thời gian sử dụng",
      "Thao tác",
    ],
  },

  booking: {
    title: "Quản lý đặt lịch",
    columns: [
      "STT",
      "Tên khách hàng",
      "Tên công ty",
      "Email công ty",
      "Tên sản phẩm",
      "Giờ đặt lịch",
      "Ngày đặt",
      "Trạng thái",
      "Nhân viên phụ trách",
      "Thao tác",
    ],
  },

  contact: {
    title: "Quản lý liên hệ",
    columns: [
      "ID",
      "Tên khách hàng",
      "Số điện thoại",
      "Email",
      "Nội dung",
      "Trạng thái",
      "Thao tác",
    ],
  },

  review: {
    title: "Quản lý đánh giá",
    columns: [
      "ID",
      "Tên khách hàng",
      "Tên sản phẩm",
      "Số sao",
      "Nội dung",
      "Ngày đánh giá",
      "Trạng thái",
      "Thao tác",
    ],
  },

  statistic: {
    title: "Thống kê",
    columns: ["Tháng", "Doanh thu", "Đơn hàng"],
  },
};

export default function AdminView(
  page = "dashboard",
  users = [],
  products = [],
  packages = [],
  bookings = [],
  contacts = [],
  reviews = [],
  employees = [],
) {
  const current = tables[page];

  let rows = "";

  if (page === "customer") {
    console.log(users);
    rows = users
      .map(
        (user, index) => `
    <tr>
      <td>${index + 1}</td>
      <td>${user.name}</td>
      <td>${user.email}</td>
      <td>${user.phone}</td>
      <td>

        <button
            class="view-customer-btn"
            data-id="${user.id}">
            Xem
        </button>

      </td>
    </tr>
  `,
      )
      .join("");
  }

  if (page === "product") {
    rows = products
      .map(
        (product, index) => `
        <tr>
          <td>${index + 1}</td>
          <td>${product.name}</td>
          <td>${product.category_name || "Không có"}</td>
          <td>
            <button
                class="edit-product-btn"
                data-id="${product.id}">
                Sửa
            </button>
            <button class="delete-btn">Xóa</button>
          </td>
        </tr>
      `,
      )
      .join("");
  }

  if (page === "product_packages") {
    rows = packages
      .map(
        (item, index) => `
        <tr>
          <td>${index + 1}</td>
          <td>${item.package_name}</td>
          <td>${item.product_name}</td>
          <td>${Number(item.total_price).toLocaleString()}đ</td>
          <td>${item.duration_time} ngày</td>
          <td>
            <button
                class="edit-package-btn"
                data-id="${item.id}">
                Sửa
            </button>
            <button class="delete-btn">Xóa</button>
          </td>
        </tr>
      `,
      )
      .join("");
  }

  if (page === "booking") {
    rows = bookings
      .map((item, index) => {
        let statusText = "";
        let statusClass = "";

        switch (item.status) {
          case "waiting":
            statusText = "Chờ phân công";
            statusClass = "status-waiting";
            break;

          case "assigned":
            statusText = "Đã phân công";
            statusClass = "status-assigned";
            break;

          case "consulting":
            statusText = "Đang tư vấn";
            statusClass = "status-consulting";
            break;

          case "completed":
            statusText = "Đã tư vấn";
            statusClass = "status-completed";
            break;

          case "cancelled":
            statusText = "Đã hủy";
            statusClass = "status-cancelled";
            break;

          default:
            statusText = item.status;
        }

        return `
        <tr>

          <td>${index + 1}</td>

          <td>${item.full_name}</td>

          <td>${item.company_name}</td>

          <td>${item.company_email}</td>

          <td>${item.product_name}</td>

          <td>${item.booking_time}</td>

          <td>${item.booking_date}</td>

          <td>
            <span class="${statusClass}">
              ${statusText}
            </span>
          </td>

          <td>
            ${item.employee_name || "Chưa phân công"}
          </td>

          <td>
          ${
            item.status === "waiting"
              ? `
                <select
                  class="assign-employee-select"
                  data-booking-id="${item.id}">

                  <option value="">
                    -- Phân công --
                  </option>

                  ${employees
                    .map(
                      (emp) => `
                        <option value="${emp.id}">
                          ${emp.name}
                        </option>
                      `,
                    )
                    .join("")}

                </select>
              `
              : item.status === "assigned" || item.status === "consulting"
                ? `
                  <select
                    class="change-employee-select"
                    data-booking-id="${item.id}">

                    ${employees
                      .map(
                        (emp) => `
                          <option
                            value="${emp.id}"
                            ${emp.id == item.employee_id ? "selected" : ""}>
                            ${emp.name}
                          </option>
                        `,
                      )
                      .join("")}

                  </select>
                `
                : `
                  <span style="color:#888;font-style:italic">
                    Không thể phân công
                  </span>
                `
          }
          </td>

        </tr>
      `;
      })
      .join("");
  }

  if (page === "contact") {
    rows = contacts
      .map(
        (contact, index) => `
          <tr>
            <td>${index + 1}</td>
            <td>${contact.name}</td>
            <td>${contact.phone}</td>
            <td>${contact.email}</td>
            <td>${contact.content}</td>

            <td>
              ${contact.status === "pending" ? "Chờ phản hồi" : "Đã phản hồi"}
            </td>

            <td>
                ${
                  contact.status === "pending"
                    ? `
                      <button
                        class="reply-btn"
                        data-id="${contact.id}"
                        data-name="${contact.name}"
                        data-phone="${contact.phone}"
                        data-email="${contact.email}"
                        data-content="${contact.content}>"
                        data-date="${contact.created_at}">
                        Trả lời
                      </button>
                    `
                    : `
                      <button
                        class="view-reply-btn"
                        data-name="${contact.name}"
                        data-phone="${contact.phone}"
                        data-email="${contact.email}"
                        data-content="${contact.content}"
                        data-date="${contact.created_at}"
                        data-reply="${contact.reply}">
                        Xem
                      </button>
                    `
                }

              <button
                class="delete-btn"
                data-id="${contact.id}">
                Xóa
              </button>
            </td>
          </tr>
        `,
      )
      .join("");
  }

  if (page === "review") {
    rows = reviews
      .map(
        (item, index) => `
          <tr>
            <td>${index + 1}</td>
            <td>${item.user_name}</td>
            <td>${item.product_name}</td>
            <td>${item.rating} ⭐</td>
            <td>${item.content}</td>
            <td>${item.created_at}</td>

            <td>
              <span class="review-status ${
                item.status === "pending"
                  ? "pending"
                  : item.status === "approved"
                    ? "approved"
                    : "hidden"
              }">
                ${
                  item.status === "pending"
                    ? "Chờ duyệt"
                    : item.status === "approved"
                      ? "Đã duyệt"
                      : "Đã ẩn"
                }
              </span>
            </td>

            <td>
              <select
                class="review-action"
                data-id="${item.id}"
              >
                <option value="">
                  Chọn 
                </option>

                <option value="approved">
                  Duyệt
                </option>

                <option value="hidden">
                  Ẩn
                </option>

                <option value="delete">
                  Xóa
                </option>
              </select>
            </td>

          </tr>
        `,
      )
      .join("");
  }

  const columns = current.columns
    ? current.columns.map((item) => `<th>${item}</th>`).join("")
    : "";

  const waitingBookings = bookings.filter(
    (item) => item.status === "waiting",
  ).length;

  const assignedBookings = bookings.filter(
    (item) => item.status === "assigned",
  ).length;

  const consultingBookings = bookings.filter(
    (item) => item.status === "consulting",
  ).length;

  const completedBookings = bookings.filter(
    (item) => item.status === "completed",
  ).length;

  const cancelledBookings = bookings.filter(
    (item) => item.status === "cancelled",
  ).length;

  const pendingContacts = contacts.filter(
    (item) => item.status === "pending",
  ).length;

  const repliedContacts = contacts.filter(
    (item) => item.status === "replied",
  ).length;

  const pendingReviews = reviews.filter(
    (item) => item.status === "pending",
  ).length;

  const approvedReviews = reviews.filter(
    (item) => item.status === "approved",
  ).length;

  const hiddenReviews = reviews.filter(
    (item) => item.status === "hidden",
  ).length;

  const cards =
    page === "dashboard"
      ? `
      <div class="admin-cards">

        <div class="card">
          <h3>👤 Khách hàng</h3>
          <p>${users.length}</p>
          <small>Tổng số khách hàng</small>
        </div>

        <div class="card">
          <h3>📦 Sản phẩm</h3>
          <p>${products.length}</p>
          <small>Tổng số sản phẩm</small>
        </div>

        <div class="card">
          <h3>📑 Gói dịch vụ</h3>
          <p>${packages.length}</p>
          <small>Tổng số gói dịch vụ</small>
        </div>

        <div class="card">
          <h3>📅 Đặt lịch</h3>
          <p>${bookings.length}</p>

          <small>
            ${waitingBookings} chờ phân công<br>
            ${assignedBookings} đã phân công<br>
            ${consultingBookings} đang tư vấn<br>
            ${completedBookings} hoàn thành<br>
            ${cancelledBookings} đã hủy
          </small>
        </div>

        <div class="card">
          <h3>💬 Liên hệ</h3>
          <p>${contacts.length}</p>

          <small>
            ${pendingContacts} chờ phản hồi<br>
            ${repliedContacts} đã phản hồi
          </small>
        </div>

        <div class="card">
          <h3>⭐ Đánh giá</h3>
          <p>${reviews.length}</p>

          <small>
            ${pendingReviews} chờ duyệt<br>
            ${approvedReviews} đã duyệt<br>
            ${hiddenReviews} đã ẩn
          </small>
        </div>

      </div>
    `
      : "";

  const table =
    page !== "dashboard" && page !== "statistic"
      ? `
        <div class="table-box">

          <table>

            <thead>
              <tr>
                ${columns}
              </tr>
            </thead>

            <tbody>
              ${
                rows ||
                `
                  <tr>
                    <td colspan="${current.columns.length}">
                      Chưa có dữ liệu
                    </td>
                  </tr>
                `
              }
            </tbody>

          </table>

        </div>
      `
      : "";

  const replyModal =
    page === "contact"
      ? `
      <div id="replyModal" class="reply-modal">

        <div class="admin-reply-box">

          <button id="closeReply" class="reply-close">
            ×
          </button>

          <h2>Phản hồi liên hệ</h2>

          <div class="reply-info">

            <div class="reply-item">
              <label>Họ tên</label>
              <input type="text" id="replyName" readonly>
            </div>

            <div class="reply-item">
              <label>Số điện thoại</label>
              <input type="text" id="replyPhone" readonly>
            </div>

            <div class="reply-item">
              <label>Email</label>
              <input type="text" id="replyEmail" readonly>
            </div>

            <div class="reply-item">
              <label>Nội dung liên hệ</label>
              <textarea id="replyContent" readonly></textarea>
            </div>

            <div class="reply-item">
              <label>Ngày liên hệ</label>
              <input type="text" id="replyDate" readonly>
            </div>

            <div class="reply-item">
              <label>Câu trả lời</label>
              <textarea
                id="replyText"
                placeholder="Nhập nội dung phản hồi..."
              ></textarea>
            </div>

          </div>

          <div class="reply-actions">

            <button id="cancelReply">
              Hủy
            </button>

            <button id="sendReply">
              Gửi phản hồi
            </button>

          </div>

        </div>

      </div>
    `
      : "";

  return `
    <div class="admin-container">

      <div class="admin-sidebar">

        <h2>ADMIN DASHBOARD</h2>

        <a href="javascript:void(0)"
           class="admin-link ${page === "dashboard" ? "active" : ""}"
           data-page="dashboard">
          <i class="fa-solid fa-house"></i>
          Tổng quan
        </a>

        <a href="javascript:void(0)"
           class="admin-link ${page === "customer" ? "active" : ""}"
           data-page="customer">
          <i class="fa-solid fa-users"></i>
          Quản lý khách hàng
        </a>

        <a href="javascript:void(0)"
           class="admin-link ${page === "product" ? "active" : ""}"
           data-page="product">
          <i class="fa-solid fa-box"></i>
          Quản lý sản phẩm
        </a>

        <a href="javascript:void(0)"
          class="admin-link ${page === "product_packages" ? "active" : ""}"
          data-page="product_packages">
          <i class="fa-solid fa-layer-group"></i>
          Quản lý gói dịch vụ
        </a>

        <a href="javascript:void(0)"
           class="admin-link ${page === "booking" ? "active" : ""}"
           data-page="booking">
          <i class="fa-solid fa-calendar-check"></i>
          Quản lý đặt lịch
        </a>

        <a href="javascript:void(0)"
           class="admin-link ${page === "contact" ? "active" : ""}"
           data-page="contact">
          <i class="fa-solid fa-comments"></i>
          Quản lý liên hệ
        </a>

        <a href="javascript:void(0)"
           class="admin-link ${page === "review" ? "active" : ""}"
           data-page="review">
          <i class="fa-solid fa-star"></i>
          Quản lý đánh giá
        </a>

        <a href="javascript:void(0)"
           class="admin-link ${page === "statistic" ? "active" : ""}"
           data-page="statistic">
          <i class="fa-solid fa-chart-column"></i>
          Thống kê
        </a>

        <a href="#/marketplace" class="admin-home">
          <i class="fa-solid fa-house-user"></i>
          Trang chủ
        </a>

      </div>

      <div class="admin-content">

        <div class="admin-header">
          <h1>${current.title}</h1>

            ${
              page !== "dashboard"
                ? `
                  <div class="admin-search">

                    <input
                      type="text"
                      id="adminSearch"
                      placeholder="Tìm kiếm..."
                    >

                    <i class="fa-solid fa-magnifying-glass"></i>

                  </div>
      `
                : ""
            }
            
        </div>

        ${cards}

        ${table}

        ${
          page === "statistic"
            ? `
              <div class="statistic-container">

                <div class="chart-filter">

                  <label for="chartSelect">
                    Chọn biểu đồ:
                  </label>

                  <select id="chartSelect">

                    <option value="bookingMonth">
                      📈 Số lượt đặt lịch theo tháng
                    </option>

                    <option value="bookingProduct">
                      📊 Số lượt đặt lịch theo sản phẩm
                    </option>

                  </select>

                </div>

                <div class="chart-box">
                  <canvas id="statisticChart"></canvas>
                </div>

              </div>
            `
            : ""
        }

        ${replyModal}

        ${
          page === "customer"
            ? `
                  <div id="customerDetailModal" class="customer-detail-modal">

                    <div class="customer-detail-box">

                      <button
                        id="closeCustomerDetail"
                        class="close-modal">
                        ×
                      </button>

                      <div id="customerDetailContent"></div>

                    </div>

                  </div>
            `
            : ""
        }

        ${
          page === "product"
            ? `
        <div id="productModal" class="product-edit-modal">

          <div class="product-edit-box">

            <button
              id="closeProductModal"
              class="product-edit-close">
              ×
            </button>

            <h2>Chỉnh sửa sản phẩm</h2>

            <div class="product-edit-form">

              <div class="product-edit-group">
                <label>ID</label>
                <input
                  id="productId"
                  readonly>
              </div>

              <div class="product-edit-group">
                <label>Tên sản phẩm</label>
                <input
                  id="productName"
                  type="text">
              </div>

              <div class="product-edit-group">
                <label>Danh mục</label>

                <select id="productCategory">

                    <option value="1">Sản phẩm thiết yếu</option>
                    <option value="2">Quản trị doanh nghiệp</option>
                    <option value="3">Sản phẩm chuyên ngành</option>
                    <option value="4">Internet, viễn thông</option>

                </select>
                
              </div>

              <div class="product-edit-group product-edit-full">
                <label>Mô tả ngắn</label>

                <textarea
                  id="productDescription"
                  rows="4">
                </textarea>
              </div>

              <div class="product-edit-group">
                <label>Developer</label>
                <input
                  id="productDeveloper"
                  readonly>
              </div>

              <div class="product-edit-group">
                <label>Rating</label>
                <input
                  id="productRating"
                  readonly>
              </div>

              <div class="product-edit-group">
                <label>Ngày tạo</label>
                <input
                  id="productCreated"
                  readonly>
              </div>

              <div class="product-edit-group product-edit-full">
                <label>Ảnh hiện tại</label>

                <img
                  id="productPreview"
                  class="product-edit-preview">
              </div>

              <div class="product-edit-group product-edit-full">
                <label>Chọn ảnh mới</label>

                <input
                  type="file"
                  id="productImage">
              </div>

            </div>

            <div class="product-edit-actions">

              <button
                id="closeProductBtn"
                class="product-edit-cancel">
                Hủy
              </button>

              <button
                id="saveProduct"
                class="product-edit-save">
                Lưu
              </button>

            </div>

          </div>

        </div>
        `
            : ""
        }

        ${
          page === "product_packages"
            ? `
              <div id="packageModal" class="package-edit-modal">

                <div class="package-edit-box">

                  <button
                    id="closePackageModal"
                    class="package-edit-close">
                    ×
                  </button>

                  <h2 class="package-edit-title">
                    Chỉnh sửa gói dịch vụ
                  </h2>

                  <div class="package-edit-form">

                    <div class="package-edit-group">
                      <label>ID</label>
                      <input
                        id="packageId"
                        readonly>
                    </div>

                    <div class="package-edit-group">
                      <label>Tên sản phẩm</label>
                      <input
                        id="packageProduct"
                        readonly>
                    </div>

                    <div class="package-edit-group package-edit-full">
                      <label>Tên gói dịch vụ</label>
                      <input
                        id="packageName"
                        type="text">
                    </div>

                    <div class="package-edit-group">
                      <label>Giá</label>
                      <input
                        id="packagePrice"
                        type="number">
                    </div>

                    <div class="package-edit-group">
                      <label>Thời gian sử dụng</label>
                      <input
                        id="packageDuration"
                        type="text"
                        placeholder="Ví dụ: 12 tháng">
                    </div>

                  </div>

                  <div class="package-edit-actions">

                    <button
                      id="closePackageBtn"
                      class="package-edit-cancel">
                      Hủy
                    </button>

                    <button
                      id="savePackage"
                      class="package-edit-save">
                      Lưu
                    </button>

                  </div>

                </div>

              </div>
        `
            : ""
        }


      </div>

    </div>
  `;
}
