const suggestedQuestions = [
  "Nhận tư vấn",
  "Các gói cước 4G/5G hiện có?",
  "Kiểm tra số dư tài khoản",
  "Cửa hàng Viettel gần nhất",
  "Báo lỗi mất sóng",
  "Hướng dẫn dùng My Viettel",
];

const defaultReplies = {
  "Nhận tư vấn": {
    reply:
      "📝 Nếu bạn cần tư vấn về sản phẩm hoặc dịch vụ của Viettel SVE, vui lòng nhấn vào nút bên dưới.",
    action: "consult",
  },

  "Các gói cước 4G/5G hiện có?": {
    reply:
      "📱 Gói cước 4G/5G Viettel phổ biến:\n- C70N: 70k/tháng — 1.5GB/ngày (45GB/tháng)\n- D120: 120k/tháng — 6GB/tháng + 6GB đêm\n- D300: 300k/tháng — 30GB/tháng + 30GB đêm\n- ST150K: 150k/tháng — 30GB/tháng + gọi miễn phí\n- ST300K: 300k/tháng — 60GB/tháng + gọi miễn phí\nĐăng ký qua app My Viettel hoặc gọi *098# để xem danh sách đầy đủ.\nKiểm tra lưu lượng còn lại: soạn KT DATA gửi 191.\nBạn muốn tìm gói phù hợp với nhu cầu?",
  },

  "Kiểm tra số dư tài khoản": {
    reply:
      "💰 Kiểm tra số dư:\n" +
      "• *101#: Tài khoản chính\n" +
      "• *102#: Tài khoản khuyến mãi\n" +
      "• *103#: Lịch sử nạp thẻ",
  },

  "Cửa hàng Viettel gần nhất": {
    reply:
      "📍 Tra cứu dịch vụ:\n- Điểm giao dịch Viettel gần nhất: soạn DIEMGUI gửi 133\n- Thông tin tích điểm Viettel++: soạn VT PLUS gửi 199\nBạn cần tra cứu thông tin gì?",
  },

  "Báo lỗi mất sóng": {
    reply:
      "🔧 Hỗ trợ kỹ thuật:\n- Mất sóng/không vào mạng: tắt nguồn 30s rồi bật lại, nếu vẫn lỗi gọi 18008098\n- Lỗi internet cáp quang: kiểm tra đèn trên modem, nếu đèn PON nhấp nháy gọi 18008098\n- Hỗ trợ truyền hình: gọi 18008098\nBạn đang gặp sự cố gì?",
  },

  "Hướng dẫn dùng My Viettel": {
    reply:
      "📱 Hướng dẫn My Viettel:\n- Tải app My Viettel từ App Store/Google Play\n- Đăng nhập bằng số điện thoại chính chủ\n- Quản lý gói cước, nạp thẻ, tra cứu lưu lượng, thanh toán hoá đơn\nBạn cần hướng dẫn thao tác nào?",
  },
};

const renderSuggestions = () => {
  const suggestionsDiv = document.getElementById("suggestions");
  if (!suggestionsDiv) return;

  suggestionsDiv.innerHTML = "";
  suggestedQuestions.forEach((question) => {
    const btn = document.createElement("button");
    btn.className = "suggestion-btn";
    btn.innerText = question;
    btn.onclick = () => sendChatMessage(question);
    suggestionsDiv.appendChild(btn);
  });
};

const sendChatMessage = async (message) => {
  // Ẩn gợi ý sau khi người dùng đã bắt đầu chat hoặc chọn một gợi ý
  const suggestionsDiv = document.getElementById("suggestions");
  if (suggestionsDiv) {
    suggestionsDiv.style.display = "none";
  }

  renderMessage(message, "user");

  // CÂU HỎI MẶC ĐỊNH
  if (defaultReplies[message]) {
    const data = defaultReplies[message];

    renderMessage(data.reply, "bot");

    switch (data.action) {
      case "consult":
        renderMessage(
          `
          <button onclick="openConsultation()" class="chat-btn">
            Nhận tư vấn
          </button>
        `,
          "bot",
        );
        break;

      case "contact":
        renderMessage(
          `
          <button onclick="contactBtn()" class="chat-btn">
            Liên hệ
          </button>
        `,
          "bot",
        );
        break;

      case "marketplace":
        renderMessage(
          `
          <button onclick="location.hash='#/marketplace'" class="chat-btn">
            Xem sản phẩm
          </button>
        `,
          "bot",
        );
        break;
    }

    return; // Không gọi API
  }

  // Tự động xác định URL API
  let apiUrl =
    "http://localhost:8088/webthuctap/chatbot/BE_chatbot/api/chatbot.php";

  console.log("Đang gọi tới API:", apiUrl);

  try {
    const response = await fetch(apiUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ message }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error("Lỗi Server:", response.status, errorText);
      throw new Error(`Mã lỗi ${response.status}`);
    }

    const data = await response.json();

    renderMessage(data.reply, "bot");

    switch (data.action) {
      case "consult":
        renderMessage(
          `
            <button onclick="openConsultation()" class="chat-btn">
              Nhận tư vấn
            </button>
          `,
          "bot",
        );
        break;

      case "contact":
        renderMessage(
          `
          <button onclick="contactBtn()" class="chat-btn">
            Liên hệ
          </button>
  `,
          "bot",
        );
        break;

      case "marketplace":
        renderMessage(
          `
          <button onclick="location.hash='#/marketplace'" class="chat-btn">
              Xem sản phẩm
          </button>
          `,
          "bot",
        );
        break;
    }
  } catch (error) {
    console.error("Chi tiết lỗi kết nối:", error);
    renderMessage(
      "Lỗi kết nối máy chủ. Vui lòng đảm bảo Apache đã bật và URL chính xác.",
      "bot",
    );
  }
};

// Khởi tạo gợi ý khi trang web tải xong
document.addEventListener("DOMContentLoaded", () => {
  renderSuggestions();
});
