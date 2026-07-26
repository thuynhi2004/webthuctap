function getStatusText(status) {
  switch (status) {
    case "assigned":
      return `<span class="employee-status waiting">Chờ tư vấn</span>`;

    case "consulting":
      return `<span class="employee-status consulting">Đang tư vấn</span>`;

    case "completed":
      return `<span class="employee-status completed">Hoàn thành</span>`;

    case "cancelled":
      return `
        <span class="employee-status cancelled">
            Đã hủy
        </span>
    `;

    default:
      return `<span class="employee-status waiting">Chờ tư vấn</span>`;
  }
}

export default function EmployeesView(employee = {}, bookings = []) {
  const assignedCount = bookings.filter(
    (item) => item.status === "assigned",
  ).length;

  const consultingCount = bookings.filter(
    (item) => item.status === "consulting",
  ).length;

  const completedCount = bookings.filter(
    (item) => item.status === "completed",
  ).length;

  const rows = bookings.length
    ? bookings
        .map((item, index) => {
          const bookingTime = new Date(
            `${item.booking_date}T${item.booking_time}`,
          );
          // Cho phép bắt đầu trước 30 phút
          bookingTime.setMinutes(bookingTime.getMinutes() - 30);
          const canConsult = new Date() >= bookingTime;

          return `
        <tr>

            <td>${index + 1}</td>

            <td>${item.full_name}</td>

            <td>${item.company_name}</td>

            <td>${item.product_name}</td>

            <td>${item.booking_date}</td>

            <td>${item.booking_time}</td>

            <td>${getStatusText(item.status)}</td>

            <td>

            <select
                class="employee-status-select"
                data-id="${item.id}"
                ${
                  item.status === "completed" || item.status === "cancelled"
                    ? "disabled"
                    : ""
                }>

                <option
                    value="assigned"
                    ${item.status === "assigned" ? "selected" : ""}>
                    Đã phân công
                </option>

                <option
                    value="consulting"
                    ${item.status === "consulting" ? "selected" : ""}
                    ${
                      item.status === "assigned" && !canConsult
                        ? "disabled"
                        : ""
                    }>
                    Đang tư vấn
                </option>

                <option
                    value="completed"
                    ${item.status === "completed" ? "selected" : ""}
                    ${item.status !== "consulting" ? "disabled" : ""}>
                    Hoàn thành
                </option>

                <option
                    value="cancelled"
                    ${item.status === "cancelled" ? "selected" : ""}>
                    Đã hủy
                </option>

            </select>

            </td>

        </tr>
        `;
        })
        .join("")
    : `
      <tr>
        <td colspan="8">
          Chưa có lịch tư vấn.
        </td>
      </tr>
    `;

  return `

<div class="employee-container">

    <div class="employee-header">

        <div class="employee-info">

            <div class="employee-avatar">
                👨‍💼
            </div>

            <div>

                <h2>
                    Xin chào,
                    ${employee.name || "Nhân viên"}
                </h2>

                <p>
                    Dashboard nhân viên tư vấn
                </p>

            </div>

        </div>

        <div class="employee-right">

            <div class="employee-date">
                ${new Date().toLocaleDateString("vi-VN")}
            </div>

            <a
                href="#/marketplace"
                class="employee-home">

                <i class="fa-solid fa-house"></i>
                Trang chủ

            </a>

            <button
                id="logoutBtn"
                class="employee-logout">

                <i class="fa-solid fa-right-from-bracket"></i>
                Đăng xuất

            </button>

        </div>

    </div>

    <div class="employee-cards">

        <div class="employee-card">

            <h3>📅</h3>

            <h2>${assignedCount}</h2>

            <p>Lịch được phân công</p>

        </div>

        <div class="employee-card">

            <h3>🔄</h3>

            <h2>${consultingCount}</h2>

            <p>Đang tư vấn</p>

        </div>

        <div class="employee-card">

            <h3>✅</h3>

            <h2>${completedCount}</h2>

            <p>Hoàn thành</p>

        </div>

    </div>

    <div class="employee-table">

        <div class="employee-table-header">

            <h2>
                Danh sách lịch tư vấn
            </h2>

            <input
                type="text"
                placeholder="Tìm kiếm..."
                id="employeeSearch">

        </div>

        <table>

            <thead>

                <tr>

                    <th>STT</th>

                    <th>Khách hàng</th>

                    <th>Công ty</th>

                    <th>Sản phẩm</th>

                    <th>Ngày</th>

                    <th>Giờ</th>

                    <th>Trạng thái</th>

                    <th>Thao tác</th>

                </tr>

            </thead>

            <tbody>

                ${rows}

            </tbody>

        </table>

    </div>

</div>

`;
}
