import Header from "./components/Header.js";
import Footer from "./components/Footer.js";
import LoginView from "./views/LoginView.js";
import OtpView from "./views/OtpView.js";
import RegisterView from "./views/RegisterView.js";
import HomeView from "./views/HomeView.js";
import AdminView from "./views/AdminView.js";
import EmployeesView from "./views/EmployeesView.js"; //trang nhân viên
import ProductDetailView from "./views/ProductDetailView.js";

import { getUsers, changePassword } from "./services/userService.js";

import { getEmployees } from "./services/employeeService.js";

import {
  getProducts,
  getProductById,
  getPackagesByProductId,
  createConsultRequest,
  getProductEdit,
  updateProduct,
} from "./services/productService.js";

import {
  getConsultRequests,
  updateConsultStatus,
  assignEmployee,
} from "./services/consultService.js";

import {
  createReview,
  getReviews,
  getUserReviews,
  getReviewsAdmin,
  updateReviewStatus,
  deleteReview,
} from "./services/reviewService.js";

import { register, verifyOtp, login } from "./services/authService.js";

import {
  getAllPackages,
  getPackageEdit,
  updatePackage,
} from "./services/packageService.js";

import {
  getContacts,
  replyContact,
  getUserContacts,
} from "./services/contactService.js";

import { getStatistic } from "./services/statisticService.js";

import ProfileView from "./views/ProfileView.js";
import { getBookings, cancelBooking } from "./services/bookingService.js";

//trang tin tức sự kiện
import NewsView from "./views/NewsView.js";
import PromotionView from "./views/PromotionView.js";
import DiscoverView from "./views/DiscoverView.js";
import AboutView from "./views/AboutView.js";
import FAQView from "./views/FAQView.js";
import PrivacyView from "./views/PrivacyView.js";

import { getCustomerDetail } from "./services/customerService.js";

import LandingView from "./views/LandingView.js";

//document.getElementById("header").innerHTML = Header();
//document.getElementById("footer").innerHTML = Footer();

function renderLayout() {
  const user = JSON.parse(localStorage.getItem("user"));
  const hash = window.location.hash;

  if (
    user &&
    (user.role === "admin" || user.role === "nhanvien") &&
    (hash.startsWith("#/admin") || hash.startsWith("#/staff"))
  ) {
    document.getElementById("header").innerHTML = "";
    document.getElementById("footer").innerHTML = "";
  } else {
    document.getElementById("header").innerHTML = Header();
    document.getElementById("footer").innerHTML = Footer();

    addLogoutEvent();
    addBookingEvent();
  }
}

let allProducts = [];
let adminPackages = [];
let employees = [];
let users = [];
let orders = [];
let bookings = [];
let reviews = [];
let contacts = [];
let limit = 6;
let currentCategory = "all";
let searchKeyword = "";
let profileTab = "order";
let currentTab = "overview"; //chuyển tab trang chi tiết
let adminPage = "dashboard";

async function renderHome() {
  allProducts = await getProducts();

  router();
}

async function router() {
  renderLayout();
  const hash = window.location.hash;

  if (hash === "" || hash === "#/") {
    document.getElementById("app").innerHTML = LandingView(allProducts);

    initLandingSlider();
    initNewsSlider();

    return;
  }

  // Trang đăng nhập
  if (hash === "#/login") {
    document.getElementById("app").innerHTML = LoginView();

    addLoginEvent();
    addTogglePasswordEvent();

    return;
  }

  // Trang đăng ký
  if (hash === "#/register") {
    document.getElementById("app").innerHTML = RegisterView();

    addRegisterEvent();
    addTogglePasswordEvent();

    return;
  }

  if (hash === "#/otp") {
    document.getElementById("app").innerHTML = OtpView();

    addVerifyOtpEvent();

    return;
  }

  if (hash === "#/news") {
    document.getElementById("app").innerHTML = NewsView();
    return;
  }

  if (hash === "#/promotion") {
    document.getElementById("app").innerHTML = PromotionView();
    return;
  }

  if (hash === "#/discover") {
    document.getElementById("app").innerHTML = DiscoverView();
    return;
  }

  if (hash === "#/about") {
    document.getElementById("app").innerHTML = AboutView();
    return;
  }

  if (hash === "#/faq") {
    document.getElementById("app").innerHTML = FAQView();

    initFAQ(); // hàm xử lý chuyển tab

    return;
  }

  if (hash === "#/privacy-policy") {
    document.getElementById("app").innerHTML = PrivacyView();

    initPrivacyPolicy();

    return;
  }

  if (hash === "#/admin") {
    const user = JSON.parse(localStorage.getItem("user"));

    if (!user || user.role !== "admin") {
      location.hash = "#/login";
      return;
    }

    users = await getUsers();
    adminPackages = await getAllPackages();
    bookings = await getConsultRequests();
    contacts = await getContacts();
    reviews = await getReviewsAdmin();
    employees = await getEmployees();

    document.getElementById("app").innerHTML = AdminView(
      adminPage,
      users,
      allProducts,
      adminPackages,
      bookings,
      contacts,
      reviews,
      employees,
    );

    addAdminEvent();
    addReplyEvent();
    addSendReplyEvent();
    addConsultStatusEvent();
    addReviewAdminEvent();
    initAdminSearch();
    addProductMenuEvent();
    addViewCustomerEvent();
    addEditProductEvent();
    addEditPackageEvent();
    addAssignEmployeeEvent();

    return;
  }

  if (hash === "#/staff") {
    const user = JSON.parse(localStorage.getItem("user"));

    if (!user || user.role !== "nhanvien") {
      location.hash = "#/login";
      return;
    }

    // lấy dữ liệu đặt lịch
    bookings = await getConsultRequests();

    // lọc dữ liệu đặt lịch theo từng nhân viên
    bookings = bookings.filter(
      (item) => Number(item.employee_id) === Number(user.id),
    );

    document.getElementById("app").innerHTML = EmployeesView(user, bookings);

    // sự kiện của trang nhân viên
    addLogoutEvent();
    addEmployeeProcessEvent();
    addEmployeeStatusEvent();

    return;
  }

  if (hash.startsWith("#product-detail/")) {
    const id = hash.split("/")[1];

    const product = await getProductById(id);
    const packages = await getPackagesByProductId(id);
    const reviews = await getReviews(id);

    const relatedProducts = allProducts.filter(
      (item) =>
        item.category_id === product.category_id && item.id !== product.id,
    );

    document.getElementById("app").innerHTML = ProductDetailView(
      product,
      currentTab,
      packages,
      relatedProducts,
      reviews,
    );

    initPriceFilter(packages); //lọc giá
    addBookingPackageEvent();

    addTabEvent();
    addDetailEvent();
    addConsultEvent();
    addConsultSubmitEvent();
    addContactEvent();
    addSendContactEvent();
    addReviewStarEvent();
    addReviewEvent();

    return;
  }

  if (hash === "#/booking") {
    currentCategory = "all";
    renderProducts();

    setTimeout(() => {
      const modal = document.getElementById("consultModal");

      if (modal) {
        modal.classList.add("show");
      }
    }, 50);

    return;
  }

  if (hash === "#/profile") {
    const user = JSON.parse(localStorage.getItem("user"));

    if (!user) {
      location.hash = "#/login";
      return;
    }

    const contacts = await getUserContacts(user.id);
    const reviews = await getUserReviews(user.id);
    const bookings = await getBookings(user.email);

    document.getElementById("app").innerHTML = ProfileView(
      user,
      profileTab,
      contacts,
      reviews,
      bookings,
    );

    addProfileTabEvent();
    addTogglePasswordEvent();
    addChangePasswordEvent();
    addCancelBookingEvent();

    return;
  }

  if (hash === "#/marketplace") {
    renderProducts();
    return;
  }

  if (hash === "#/marketplace-contact") {
    renderProducts();

    setTimeout(() => {
      const modal = document.getElementById("contactModal");

      if (modal) {
        modal.classList.add("show");
      }
    }, 50);

    return;
  }

  document.getElementById("app").innerHTML = LandingView(allProducts);

  //renderProducts();
  //Trang chủ
  //renderProducts();
}

function renderProducts() {
  let filteredProducts = allProducts;

  // lọc danh mục
  if (currentCategory !== "all") {
    filteredProducts = filteredProducts.filter(
      (product) => product.category_id == currentCategory,
    );
  }

  // lọc từ khóa
  if (searchKeyword.trim() !== "") {
    const keyword = searchKeyword.toLowerCase().trim();

    filteredProducts = filteredProducts.filter((product) => {
      return (
        product.name.toLowerCase().trim().includes(keyword) ||
        product.short_description.toLowerCase().trim().includes(keyword)
      );
    });
  }

  document.getElementById("app").innerHTML = HomeView(
    filteredProducts,
    limit,
    currentCategory,
    searchKeyword,
  );

  addLoadMoreEvent();
  addCategoryEvent();
  addSearchEvent();
  addDetailEvent();
  addConsultEvent();
  addConsultSubmitEvent();
  addContactEvent();
  addSendContactEvent();
  addProductMenuEvent();
  openConsultFromProduct();

  const searchInput = document.getElementById("searchInput");

  if (searchInput) {
    searchInput.focus();
    searchInput.setSelectionRange(searchKeyword.length, searchKeyword.length);
  }
}

function addSearchEvent() {
  const searchInput = document.getElementById("searchInput");

  if (!searchInput) return;

  searchInput.addEventListener("input", (e) => {
    searchKeyword = e.target.value;

    limit = 6;

    renderProducts();
  });
}

function addLoadMoreEvent() {
  const loadMoreBtn = document.getElementById("loadMoreBtn");

  const showLessBtn = document.getElementById("showLessBtn");

  if (loadMoreBtn) {
    loadMoreBtn.addEventListener("click", () => {
      limit += 6;

      renderProducts();
    });
  }

  if (showLessBtn) {
    showLessBtn.addEventListener("click", () => {
      limit = 6;

      renderProducts();
    });
  }
}

function addTabEvent() {
  const tabs = document.querySelectorAll(".tab-btn");

  tabs.forEach((tab) => {
    tab.addEventListener("click", async () => {
      currentTab = tab.dataset.tab;

      const id = window.location.hash.split("/")[1];

      const product = await getProductById(id);
      const packages = await getPackagesByProductId(id);
      const reviews = await getReviews(id);

      const relatedProducts = allProducts.filter(
        (item) =>
          item.category_id === product.category_id && item.id !== product.id,
      );

      document.getElementById("app").innerHTML = ProductDetailView(
        product,
        currentTab,
        packages,
        relatedProducts,
        reviews,
      );

      initPriceFilter(packages); //lọc giá

      addTabEvent();
      addDetailEvent();
      addConsultEvent();
      addConsultSubmitEvent();
      addReviewStarEvent();
      addReviewEvent();
    });
  });
}

function addCategoryEvent() {
  const categories = document.querySelectorAll(".category");

  categories.forEach((item) => {
    item.addEventListener("click", () => {
      currentCategory = item.dataset.category;

      limit = 6;

      renderProducts();
    });
  });
}

function addDetailEvent() {
  const buttons = document.querySelectorAll(".detail-btn");

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.dataset.id;

      location.hash = `#product-detail/${id}`;
    });
  });
}

function addConsultEvent() {
  const btn = document.getElementById("consultBtn");
  const modal = document.getElementById("consultModal");
  const close = document.getElementById("closeModal");
  const cancel = document.getElementById("cancelConsult");

  if (!btn || !modal) return;

  btn.addEventListener("click", () => {
    modal.classList.add("show");

    setMinDate();
    validateBookingDate();
  });

  close?.addEventListener("click", () => {
    modal.classList.remove("show");
  });

  cancel?.addEventListener("click", () => {
    modal.classList.remove("show");
  });

  modal.addEventListener("click", (e) => {
    if (e.target === modal) {
      modal.classList.remove("show");
    }
  });
}

/*set ngày đặt lịch*/
function setMinDate() {
  const dateInput = document.getElementById("bookingDate");

  if (!dateInput) return;

  const today = new Date();

  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, "0");
  const day = String(today.getDate()).padStart(2, "0");

  dateInput.min = `${year}-${month}-${day}`;
}

/*kiểm tra thứ 7, chủ nhật*/
function validateBookingDate() {
  const dateInput = document.getElementById("bookingDate");

  if (!dateInput) return;

  dateInput.addEventListener("change", () => {
    const selectedDate = new Date(dateInput.value);

    const day = selectedDate.getDay();

    if (day === 0 || day === 6) {
      alert("Không thể đặt lịch vào thứ 7 hoặc chủ nhật.");

      dateInput.value = "";
    }
  });
}

/*khách hàng đặt lịch tư vấn*/
function addConsultSubmitEvent() {
  const btn = document.getElementById("submitConsult");

  if (!btn) return;

  btn.addEventListener("click", async () => {
    const data = {
      full_name: document.getElementById("fullName").value,
      phone: document.getElementById("phone").value,
      company_name: document.getElementById("companyName").value,
      company_email: document.getElementById("companyEmail").value,
      booking_date: document.getElementById("bookingDate").value,
      booking_time: document.getElementById("bookingTime").value,
      product_id: document.getElementById("productId").value,
      am_code: document.getElementById("amCode").value,
      broker_code: document.getElementById("brokerCode").value,
    };

    // Kiểm tra dữ liệu
    if (
      !data.full_name ||
      !data.phone ||
      !data.company_name ||
      !data.company_email ||
      !data.booking_date ||
      !data.booking_time ||
      !data.product_id
    ) {
      alert("Vui lòng nhập đầy đủ thông tin!");
      return;
    }

    try {
      const result = await createConsultRequest(data);
      console.log(result);

      // Đặt lịch thành công (không trùng)
      if (result.success) {
        alert(result.message);

        clearConsultForm();

        document.getElementById("consultModal").classList.remove("show");
        return;
      }

      // Trùng lịch
      if (result.duplicate) {
        const ok = confirm(result.message);

        // Giữ lịch cũ
        if (!ok) {
          return;
        }

        console.log("Gửi request lần 2...");

        const result2 = await createConsultRequest({
          ...data,
          replace_booking_id: result.booking_id,
        });

        console.log("Result2:", result2);

        alert(result2.message);

        if (result2.success) {
          clearConsultForm();

          document.getElementById("consultModal").classList.remove("show");
        }

        return;
      }

      alert(result.message);
    } catch (e) {
      console.error(e);
      alert("Có lỗi xảy ra, vui lòng thử lại!");
    }
  });
}

// Hàm xóa dữ liệu form
function clearConsultForm() {
  document.getElementById("fullName").value = "";
  document.getElementById("phone").value = "";
  document.getElementById("companyName").value = "";
  document.getElementById("companyEmail").value = "";
  document.getElementById("bookingDate").value = "";
  document.getElementById("bookingTime").value = "";
  document.getElementById("productId").value = "";
  document.getElementById("amCode").value = "";
  document.getElementById("brokerCode").value = "";
}

/*đăng nhập, đăng kí*/
function addRegisterEvent() {
  const btn = document.getElementById("sendOtpBtn");

  if (!btn) return;

  btn.addEventListener("click", async () => {
    const data = {
      name: document.getElementById("name").value,
      email: document.getElementById("email").value,
      phone: document.getElementById("phone").value,
      password: document.getElementById("password").value,
    };

    const result = await register(data);

    console.log(result);

    if (result.success) {
      localStorage.setItem("registerEmail", data.email);

      alert("OTP đã được gửi về email!");

      location.hash = "#/otp";
    } else {
      alert(result.message);
    }
  });
}

function addLoginEvent() {
  const btn = document.getElementById("loginBtn");

  if (!btn) return;

  btn.addEventListener("click", async () => {
    const data = {
      phone: document.getElementById("loginPhone").value,
      password: document.getElementById("loginPassword").value,
    };

    const result = await login(data);

    if (result.success) {
      localStorage.setItem("user", JSON.stringify(result.user));

      alert("Đăng nhập thành công!");

      if (result.user.role === "admin") {
        location.hash = "#/admin";
      } else if (result.user.role === "nhanvien") {
        location.hash = "#/staff";
      } else {
        location.hash = "#/marketplace";
      }
    } else {
      alert(result.message);
    }
  });
}

function addLogoutEvent() {
  const btn = document.getElementById("logoutBtn");

  if (!btn) return;

  btn.addEventListener("click", (e) => {
    e.preventDefault();

    localStorage.removeItem("user");

    renderLayout();

    location.hash = "#/marketplace";
  });
}

/*ẩn, hiện mật khẩu*/
function addTogglePasswordEvent() {
  const icons = document.querySelectorAll(".toggle-password");

  icons.forEach((icon) => {
    icon.addEventListener("click", () => {
      const input = document.getElementById(icon.dataset.target);

      if (input.type === "password") {
        input.type = "text";

        icon.classList.remove("fa-eye");
        icon.classList.add("fa-eye-slash");
      } else {
        input.type = "password";

        icon.classList.remove("fa-eye-slash");
        icon.classList.add("fa-eye");
      }
    });
  });
}

function addVerifyOtpEvent() {
  const btn = document.getElementById("verifyBtn");

  if (!btn) return;

  btn.addEventListener("click", async () => {
    const inputs = document.querySelectorAll(".otp-input");

    let otp = "";

    inputs.forEach((input) => {
      otp += input.value;
    });

    const email = localStorage.getItem("registerEmail");

    const result = await verifyOtp({
      email,
      otp,
    });

    if (result.success) {
      alert("Đăng ký thành công!");

      localStorage.removeItem("registerEmail");

      location.hash = "#/login";
    } else {
      alert(result.message);
    }
  });
}

function addAdminEvent() {
  const links = document.querySelectorAll(".admin-link");

  links.forEach((link) => {
    link.addEventListener("click", async (e) => {
      e.preventDefault();

      adminPage = link.dataset.page;

      if (adminPage === "customer") {
        users = await getUsers();
      }

      if (adminPage === "product") {
        allProducts = await getProducts();
      }

      if (adminPage === "product_packages") {
        adminPackages = await getAllPackages();
      }

      if (adminPage === "booking") {
        bookings = await getConsultRequests();
        employees = await getEmployees();
      }

      if (adminPage === "contact") {
        contacts = await getContacts();
      }

      if (adminPage === "review") {
        reviews = await getReviewsAdmin();
      }

      document.getElementById("app").innerHTML = AdminView(
        adminPage,
        users,
        allProducts,
        adminPackages,
        bookings,
        contacts,
        reviews,
        employees,
      );

      if (adminPage === "statistic") {
        renderStatisticChart();
      }

      addAdminEvent();
      addReplyEvent();
      addSendReplyEvent();
      addViewReplyEvent();
      addConsultStatusEvent();
      addReviewAdminEvent();
      initAdminSearch();
      addViewCustomerEvent();
      addEditProductEvent();
      addEditPackageEvent();
      addAssignEmployeeEvent();
    });
  });
}

/*biểu đồ thống kê*/
async function renderStatisticChart() {
  const data = await getStatistic();

  const select = document.getElementById("chartSelect");

  const ctx = document.getElementById("statisticChart").getContext("2d");

  let chart;

  function draw() {
    if (chart) chart.destroy();

    if (select.value === "bookingMonth") {
      chart = new Chart(ctx, {
        type: "line",
        data: {
          labels: data.month.map((i) => i.month),
          datasets: [
            {
              label: "Số lượt đặt lịch theo tháng",
              data: data.month.map((i) => Number(i.total)),
              borderColor: "#e30613",
              backgroundColor: "#e30613",
              fill: false,
              tension: 0.3,
            },
          ],
        },
        options: {
          responsive: true,
          scales: {
            y: {
              beginAtZero: true,
              ticks: {
                stepSize: 1,
                precision: 0,
              },
            },
          },
        },
      });
    } else {
      chart = new Chart(ctx, {
        type: "bar",
        data: {
          labels: data.product.map((i) => i.name),
          datasets: [
            {
              label: "Số lượt đặt lịch theo sản phẩm",
              data: data.product.map((i) => Number(i.total)),
              backgroundColor: [
                "#e30613",
                "#ff6384",
                "#36a2eb",
                "#4bc0c0",
                "#ffcd56",
                "#9966ff",
                "#ff9f40",
                "#2ecc71",
              ],
            },
          ],
        },
        options: {
          responsive: true,
          scales: {
            y: {
              beginAtZero: true,
              ticks: {
                stepSize: 1,
                precision: 0,
              },
            },
          },
        },
      });
    }
  }

  draw();

  select.onchange = draw;
}

/*liên hệ*/
function addContactEvent() {
  const btn = document.getElementById("contactBtn");
  const modal = document.getElementById("contactModal");

  const close = document.getElementById("closeContact");
  const cancel = document.getElementById("cancelContact");

  if (!btn || !modal) return;

  btn.addEventListener("click", () => {
    const user = JSON.parse(localStorage.getItem("user"));

    if (!user) {
      alert("Vui lòng đăng nhập để liên hệ!");
      location.hash = "#/login";
      return;
    }

    modal.classList.add("show");
  });

  close?.addEventListener("click", () => {
    modal.classList.remove("show");
  });

  cancel?.addEventListener("click", () => {
    modal.classList.remove("show");
  });

  modal.addEventListener("click", (e) => {
    if (e.target === modal) {
      modal.classList.remove("show");
    }
  });
}

/*csdl liên hệ*/
async function addSendContactEvent() {
  const btn = document.getElementById("sendContact");

  btn?.addEventListener("click", async () => {
    const user = JSON.parse(localStorage.getItem("user"));

    const content = document.getElementById("contactContent").value;

    if (!content) {
      alert("Vui lòng nhập nội dung liên hệ!");
      return;
    }

    const response = await fetch(
      "http://localhost:8088/webthuctap/backend-tnc/api/create_contact.php",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          user_id: user.id,
          content,
        }),
      },
    );

    const result = await response.json();

    if (result.success) {
      alert("Gửi liên hệ thành công!");

      document.getElementById("contactContent").value = "";

      document.getElementById("contactModal").classList.remove("show");
    }
  });
}

/*mở modal liên hệ*/
function addReplyEvent() {
  const buttons = document.querySelectorAll(".reply-btn");

  const modal = document.getElementById("replyModal");

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      modal.classList.add("show");

      document.getElementById("replyName").value = btn.dataset.name;

      document.getElementById("replyPhone").value = btn.dataset.phone;

      document.getElementById("replyEmail").value = btn.dataset.email;

      document.getElementById("replyDate").value = btn.dataset.date;

      document.getElementById("replyContent").value = btn.dataset.content;

      document.getElementById("sendReply").dataset.id = btn.dataset.id;
    });
  });

  document.getElementById("closeReply")?.addEventListener("click", () => {
    modal.classList.remove("show");
  });

  document.getElementById("cancelReply")?.addEventListener("click", () => {
    modal.classList.remove("show");
  });
}

/*gửi phản hồi liên hệ*/
function addSendReplyEvent() {
  const btn = document.getElementById("sendReply");

  btn?.addEventListener("click", async () => {
    console.log("Đã nhấn gửi");
    const user = JSON.parse(localStorage.getItem("user"));

    const id = btn.dataset.id;

    const reply = document.getElementById("replyText").value;

    if (!reply) {
      alert("Vui lòng nhập nội dung phản hồi!");
      return;
    }

    const result = await replyContact({
      id,
      reply,
    });

    if (result.success) {
      alert("Phản hồi thành công!");

      contacts = await getContacts();

      document.getElementById("app").innerHTML = AdminView(
        "contact",
        users,
        allProducts,
        adminPackages,
        bookings,
        contacts,
      );

      addAdminEvent();
      addReplyEvent();
      addSendReplyEvent();
      addViewReplyEvent();
      addConsultStatusEvent();
      addViewCustomerEvent();
    }
  });
}

/*xem phản hồi*/
function addViewReplyEvent() {
  const buttons = document.querySelectorAll(".view-reply-btn");

  const modal = document.getElementById("replyModal");

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      modal.classList.add("show");

      document.getElementById("replyName").value = btn.dataset.name;

      document.getElementById("replyPhone").value = btn.dataset.phone;

      document.getElementById("replyEmail").value = btn.dataset.email;

      document.getElementById("replyDate").value = btn.dataset.date;

      document.getElementById("replyContent").value = btn.dataset.content;

      document.getElementById("replyText").value = btn.dataset.reply;

      document.getElementById("replyText").readOnly = true;

      document.getElementById("sendReply").style.display = "none";
    });
  });
}

/*mở modal đặt lịch*/
function addBookingEvent() {
  const btn = document.getElementById("bookingBtn");

  if (!btn) return;

  btn.addEventListener("click", () => {
    const modal = document.getElementById("consultModal");

    // Nếu đang ở HomeView thì mở luôn
    if (modal) {
      modal.classList.add("show");

      setMinDate();
      validateBookingDate();
    } else {
      // Nếu đang ở trang khác thì chuyển về Home
      location.hash = "#/booking";
    }
  });
}
/*khách hàng hủy đặt lịch*/
function addCancelBookingEvent() {
  const buttons = document.querySelectorAll(".cancel-booking-btn");
  console.log(buttons); // kiểm tra có tìm thấy nút không
  buttons.forEach((btn) => {
    btn.addEventListener("click", async () => {
      if (!confirm("Bạn có chắc muốn hủy lịch tư vấn này?")) {
        return;
      }

      const id = btn.dataset.id;

      const result = await cancelBooking(id);

      if (result.success) {
        alert("Đã hủy lịch tư vấn.");
        location.reload();
      } else {
        alert(result.message || "Không thể hủy lịch.");
      }
    });
  });
}

/*xử lý đặt lịch*/
function addConsultStatusEvent() {
  document.querySelectorAll(".approve-btn").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const confirmApprove = confirm(
        "Bạn có chắc muốn chấp nhận lịch tư vấn này không?",
      );

      if (!confirmApprove) return;

      const result = await updateConsultStatus({
        id: btn.dataset.id,
        status: "approved",
      });

      // Hiển thị thông báo từ backend
      alert(result.message);

      // Nếu backend trả về false thì dừng luôn
      if (!result.success) return;

      bookings = await getConsultRequests();

      document.getElementById("app").innerHTML = AdminView(
        "booking",
        users,
        allProducts,
        adminPackages,
        bookings,
        contacts,
        reviews,
      );

      addAdminEvent();
      addConsultStatusEvent();
      addReplyEvent();
      addSendReplyEvent();
      addViewReplyEvent();
      addViewCustomerEvent();
    });
  });

  document.querySelectorAll(".reject-btn").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const confirmReject = confirm(
        "Bạn có chắc muốn từ chối lịch tư vấn này không?",
      );

      if (!confirmReject) return;

      const result = await updateConsultStatus({
        id: btn.dataset.id,
        status: "rejected",
      });

      alert(result.message);

      if (!result.success) return;

      bookings = await getConsultRequests();

      document.getElementById("app").innerHTML = AdminView(
        "booking",
        users,
        allProducts,
        adminPackages,
        bookings,
        contacts,
        reviews,
      );

      addAdminEvent();
      addConsultStatusEvent();
      addReplyEvent();
      addSendReplyEvent();
      addViewReplyEvent();
      addViewCustomerEvent();
    });
  });
}

/*phân công đặt lịch*/
function addAssignEmployeeEvent() {
  document
    .querySelectorAll(".assign-employee-select, .change-employee-select")
    .forEach((select) => {
      // Lưu giá trị ban đầu
      select.dataset.oldValue = select.value;

      select.addEventListener("change", async () => {
        const employeeId = select.value;
        const bookingId = select.dataset.bookingId;

        if (!employeeId) return;

        // Nếu đã có nhân viên trước đó thì hỏi xác nhận
        if (
          select.classList.contains("change-employee-select") &&
          employeeId !== select.dataset.oldValue
        ) {
          const ok = confirm(
            "Bạn có chắc muốn đổi nhân viên phụ trách tư vấn không?",
          );

          if (!ok) {
            select.value = select.dataset.oldValue;
            return;
          }
        }

        const result = await assignEmployee({
          id: bookingId,
          employee_id: employeeId,
        });

        alert(result.message);

        if (!result.success) {
          select.value = select.dataset.oldValue;
          return;
        }

        // cập nhật giá trị mới
        select.dataset.oldValue = employeeId;

        bookings = await getConsultRequests();

        document.getElementById("app").innerHTML = AdminView(
          "booking",
          users,
          allProducts,
          adminPackages,
          bookings,
          contacts,
          reviews,
          employees,
        );

        addAdminEvent();
        addAssignEmployeeEvent();
      });
    });
}

/* nhân viên xử lý tư vấn */
function addEmployeeProcessEvent() {
  // mở modal
  document.querySelectorAll(".employee-action-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.getElementById("employeeProcessModal").classList.add("show");

      document.getElementById("processCustomer").value = btn.dataset.customer;

      document.getElementById("processCompany").value = btn.dataset.company;

      document.getElementById("processProduct").value = btn.dataset.product;

      document.getElementById("processDate").value = btn.dataset.date;

      document.getElementById("processTime").value = btn.dataset.time;

      document.getElementById("saveProcess").dataset.id = btn.dataset.id;
    });
  });

  // đóng modal
  document
    .getElementById("closeEmployeeProcess")
    ?.addEventListener("click", () => {
      document.getElementById("employeeProcessModal").classList.remove("show");
    });

  document
    .getElementById("cancelEmployeeProcess")
    ?.addEventListener("click", () => {
      document.getElementById("employeeProcessModal").classList.remove("show");
    });

  // lưu xử lý
  document
    .getElementById("saveProcess")
    ?.addEventListener("click", async () => {
      const id = document.getElementById("saveProcess").dataset.id;

      const note = document.getElementById("employeeNote").value;

      const status = document.getElementById("employeeStatus").value;

      const result = await updateConsultStatus({
        id,
        status,
        note,
      });

      alert(result.message);

      if (!result.success) return;

      document.getElementById("employeeProcessModal").classList.remove("show");

      const user = JSON.parse(localStorage.getItem("user"));

      bookings = await getConsultRequests();

      bookings = bookings.filter(
        (item) => Number(item.employee_id) === Number(user.id),
      );

      document.getElementById("app").innerHTML = EmployeesView(user, bookings);

      addLogoutEvent();
      addEmployeeProcessEvent();
    });
}

/*nhân viên cập nhật trạng thái*/
function addEmployeeStatusEvent() {
  document.querySelectorAll(".employee-status-select").forEach((select) => {
    select.addEventListener("change", async () => {
      const ok = confirm("Bạn có chắc muốn cập nhật trạng thái?");

      if (!ok) {
        router();
        return;
      }

      const result = await updateConsultStatus({
        id: select.dataset.id,
        status: select.value,
      });

      alert(result.message);

      if (!result.success) return;

      const user = JSON.parse(localStorage.getItem("user"));

      bookings = await getConsultRequests();

      bookings = bookings.filter(
        (item) => Number(item.employee_id) === Number(user.id),
      );

      document.getElementById("app").innerHTML = EmployeesView(user, bookings);

      addLogoutEvent();
      addEmployeeStatusEvent();
    });
  });
}
/*hiệu ứng sao đánh giá*/
function addReviewStarEvent() {
  const stars = document.querySelectorAll(".star");

  stars.forEach((star) => {
    star.addEventListener("mouseenter", () => {
      const value = star.dataset.value;

      stars.forEach((s) => {
        s.classList.toggle("active", s.dataset.value <= value);
      });
    });

    star.addEventListener("click", () => {
      document.getElementById("reviewRating").value = star.dataset.value;
    });
  });

  document.querySelector(".star-rating")?.addEventListener("mouseleave", () => {
    const value = document.getElementById("reviewRating").value;

    stars.forEach((s) => {
      s.classList.toggle("active", s.dataset.value <= value);
    });
  });
}

/*khách hàng gửi đánh giá*/
function addReviewEvent() {
  const btn = document.getElementById("submitReview");

  if (!btn) return;

  btn.addEventListener("click", async () => {
    const user = JSON.parse(localStorage.getItem("user"));

    const rating = document.getElementById("reviewRating").value;

    const content = document.getElementById("reviewContent").value;

    const productId = window.location.hash.split("/")[1];

    if (rating == 0) {
      alert("Vui lòng chọn số sao.");
      return;
    }

    if (!content) {
      alert("Vui lòng nhập nội dung.");
      return;
    }

    const result = await createReview({
      user_id: user.id,
      product_id: productId,
      rating,
      content,
    });

    if (result.success) {
      alert("Đánh giá đã được gửi và chờ duyệt.");

      document.getElementById("reviewContent").value = "";

      document.getElementById("reviewRating").value = 0;
    }
  });
}

/*admin xử lý đánh giá*/
function addReviewAdminEvent() {
  document.querySelectorAll(".review-action").forEach((select) => {
    select.addEventListener("change", async () => {
      const id = select.dataset.id;
      const action = select.value;

      if (action === "delete") {
        if (!confirm("Xóa đánh giá này?")) return;

        await deleteReview(id);
      } else {
        await updateReviewStatus({
          id,
          status: action,
        });
      }

      reviews = await getReviewsAdmin();

      document.getElementById("app").innerHTML = AdminView(
        "review",
        users,
        allProducts,
        adminPackages,
        bookings,
        contacts,
        reviews,
      );

      addAdminEvent();
      addReviewAdminEvent();
    });
  });
}

/*chuyển tab tài khoản user*/
function addProfileTabEvent() {
  document.querySelectorAll(".profile-tab").forEach((btn) => {
    btn.addEventListener("click", () => {
      profileTab = btn.dataset.tab;

      router();
    });
  });
}

/*chuyển tab trang FAQ*/
function initFAQ() {
  // ================= TAB =================
  const tabs = document.querySelectorAll(".category-btn");
  const contents = document.querySelectorAll(".faq-content");

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      tabs.forEach((btn) => btn.classList.remove("active"));
      contents.forEach((content) => content.classList.remove("active"));

      tab.classList.add("active");

      document.getElementById(tab.dataset.target).classList.add("active");
    });
  });

  // ================= ACCORDION =================
  document.querySelectorAll(".faq-question").forEach((question) => {
    question.addEventListener("click", () => {
      const item = question.parentElement;

      item.classList.toggle("active");
    });
  });
}

/* Accordion trang Chính sách bảo mật */
function initPrivacyPolicy() {
  document.querySelectorAll(".accordion-header").forEach((header) => {
    header.addEventListener("click", () => {
      const item = header.parentElement;

      item.classList.toggle("active");
    });
  });
}

function initPriceFilter(packages) {
  const range = document.getElementById("priceRange");
  const priceValue = document.getElementById("priceValue");
  const packageList = document.getElementById("packageList");

  if (!range) return;

  function render(maxPrice) {
    priceValue.textContent = Number(maxPrice).toLocaleString("vi-VN") + "đ";

    packageList.innerHTML = packages
      .filter((item) => Number(item.total_price) <= maxPrice)
      .map(
        (item) => `
                <div class="package-card">

                    <h3>${item.package_name}</h3>

                    <div class="package-info">

                        <p>
                            <span>Số lượng</span>
                            <strong>${item.quantity}</strong>
                        </p>

                        <p>
                            <span>Thời gian sử dụng</span>
                            <strong>${item.duration_time}</strong>
                        </p>

                        <p>
                            <span>Phí khởi tạo</span>
                            <strong>${Number(item.setup_fee).toLocaleString()} đ</strong>
                        </p>

                    </div>

                    <div class="package-price">

                        <span>Tổng tiền</span>

                        <h2>${Number(item.total_price).toLocaleString()} đ</h2>

                    </div>

                    <button
                        class="buy-btn booking-package-btn"
                        data-product="${item.product_id}">
                        Đặt lịch
                    </button>
                      
                </div>
            `,
      )
      .join("");

    addBookingPackageEvent();
  }

  render(Number(range.value));
  range.addEventListener("input", () => {
    render(Number(range.value));
  });
}

/*nút đặt lịch trang chi tiết*/
function addBookingPackageEvent() {
  document.querySelectorAll(".booking-package-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      // lưu sản phẩm được chọn
      localStorage.setItem("consultProductId", btn.dataset.product);
      // chuyển về Home
      location.hash = "#/marketplace";
    });
  });
}

function openConsultFromProduct() {
  const productId = localStorage.getItem("consultProductId");

  if (!productId) return;

  const modal = document.getElementById("consultModal");
  const select = document.getElementById("productId");

  if (!modal || !select) return;

  modal.classList.add("show");

  select.value = productId;

  setMinDate();
  validateBookingDate();

  localStorage.removeItem("consultProductId");
}

/*đổi mật khẩu*/
function addTogglePasswordProfile() {
  document.querySelectorAll(".toggle-password").forEach((icon) => {
    icon.addEventListener("click", () => {
      const input = icon.previousElementSibling;

      if (input.type === "password") {
        input.type = "text";

        icon.classList.remove("fa-eye");
        icon.classList.add("fa-eye-slash");
      } else {
        input.type = "password";

        icon.classList.remove("fa-eye-slash");
        icon.classList.add("fa-eye");
      }
    });
  });
}

async function handleChangePassword() {
  const user = JSON.parse(localStorage.getItem("user"));

  const oldPassword = document.getElementById("oldPassword").value;
  const newPassword = document.getElementById("newPassword").value;
  const confirmPassword = document.getElementById("confirmPassword").value;

  if (!oldPassword || !newPassword || !confirmPassword) {
    alert("Vui lòng nhập đầy đủ thông tin.");
    return;
  }

  if (newPassword !== confirmPassword) {
    alert("Mật khẩu xác nhận không khớp.");
    return;
  }

  const data = await changePassword({
    user_id: user.id,
    old_password: oldPassword,
    new_password: newPassword,
  });

  alert(data.message);

  if (data.success) {
    document.getElementById("oldPassword").value = "";
    document.getElementById("newPassword").value = "";
    document.getElementById("confirmPassword").value = "";
  }
}

function addChangePasswordEvent() {
  const btn = document.getElementById("changePasswordBtn");

  if (!btn) return;

  btn.addEventListener("click", handleChangePassword);
}

/*tìm kiếm admin dashboard*/
function initAdminSearch() {
  const input = document.getElementById("adminSearch");

  if (!input) return;

  input.addEventListener("keyup", function () {
    const keyword = this.value.toLowerCase().trim();

    const rows = document.querySelectorAll(".table-box tbody tr");

    rows.forEach((row) => {
      const text = row.textContent.toLowerCase();

      row.style.display = text.includes(keyword) ? "" : "none";
    });
  });
}

/*lọc sản phẩm navbar*/
function addProductMenuEvent() {
  document.querySelectorAll(".product-dropdown a").forEach((item) => {
    item.addEventListener("click", (e) => {
      e.preventDefault();

      currentCategory = item.dataset.category;

      renderProducts(); // hoặc chuyển về Home rồi render
    });
  });
}

/*tab khách hàng - admin dashboard*/
function renderCustomerDetail(data) {
  const html = `

    <div class="customer-header">

        <h2>Chi tiết khách hàng</h2>

          <div class="customer-info">

              <div>
                  <strong>Họ tên</strong><br>
                  ${data.customer.name}
              </div>

              <div>
                  <strong>Email</strong><br>
                  ${data.customer.email}
              </div>

              <div>
                  <strong>SĐT</strong><br>
                  ${data.customer.phone}
              </div>

          </div>

    </div>

    ${renderBookingSection(data.bookings)}

    ${renderContactSection(data.contacts)}

    ${renderReviewSection(data.reviews)}

    `;

  document.getElementById("customerDetailContent").innerHTML = html;

  document.querySelectorAll(".customer-section-header").forEach((item) => {
    item.onclick = () => {
      item.parentElement.classList.toggle("active");
    };
  });
}

function renderBookingSection(bookings) {
  return `

    <div class="customer-section">

    <div class="customer-section-header">

    <span>

    📅 Đặt lịch tư vấn (${bookings.length})

    </span>

    <span>▼</span>

    </div>

    <div class="customer-section-body">

    ${
      bookings.length
        ? bookings
            .map(
              (item) => `

    <div class="customer-item">

    <b>Sản phẩm:</b> ${item.product_name}<br>

    <b>Ngày:</b> ${item.booking_date}<br>

    <b>Giờ:</b> ${item.booking_time}<br>

    <b>Trạng thái:</b> ${item.status}

    </div>

    `,
            )
            .join("")
        : "Chưa có lịch tư vấn"
    }

    </div>

    </div>

    `;
}

function renderContactSection(contacts) {
  return `

    <div class="customer-section">

    <div class="customer-section-header">

    <span>

    💬 Liên hệ (${contacts.length})

    </span>

    <span>▼</span>

    </div>

    <div class="customer-section-body">

    ${
      contacts.length
        ? contacts
            .map(
              (item) => `

    <div class="customer-item">

    <b>Ngày:</b>

    ${item.created_at}<br><br>

    <b>Nội dung:</b><br>

    ${item.content}<br><br>

    <b>Phản hồi:</b><br>

    ${item.reply ?? "Chưa phản hồi"}

    </div>

    `,
            )
            .join("")
        : "Chưa có liên hệ"
    }

    </div>

    </div>

    `;
}

function renderReviewSection(reviews) {
  return `

    <div class="customer-section">

    <div class="customer-section-header">

    <span>

    ⭐ Đánh giá (${reviews.length})

    </span>

    <span>▼</span>

    </div>

    <div class="customer-section-body">

    ${
      reviews.length
        ? reviews
            .map(
              (item) => `

    <div class="customer-item">

    <b>Sản phẩm:</b>

    ${item.product_name}<br>

    <b>Số sao:</b>

    ${"⭐".repeat(item.rating)}<br><br>

    ${item.content}

    </div>

    `,
            )
            .join("")
        : "Chưa có đánh giá"
    }

    </div>

    </div>

    `;
}

function addViewCustomerEvent() {
  document.querySelectorAll(".view-customer-btn").forEach((btn) => {
    btn.addEventListener("click", async () => {
      console.log(btn.outerHTML);
      console.log(btn.dataset.id);

      const data = await getCustomerDetail(btn.dataset.id);

      console.log(data);

      if (!data.success) {
        alert("Không lấy được thông tin khách hàng.");
        return;
      }

      renderCustomerDetail(data);

      document.getElementById("customerDetailModal").classList.add("show");
    });
  });

  document
    .getElementById("closeCustomerDetail")
    ?.addEventListener("click", () => {
      document.getElementById("customerDetailModal").classList.remove("show");
    });
}

/*chỉnh sửa sản phẩm - admin dashboard*/
function addEditProductEvent() {
  document.querySelectorAll(".edit-product-btn").forEach((btn) => {
    btn.addEventListener("click", async () => {
      console.log("Đã click nút sửa");
      const product = await getProductEdit(btn.dataset.id);
      console.log(product);

      document.getElementById("productModal").classList.add("show");

      document.getElementById("productId").value = product.id;
      document.getElementById("productName").value = product.name;
      document.getElementById("productDescription").value =
        product.short_description;

      document.getElementById("productDeveloper").value = product.developer;

      document.getElementById("productRating").value = product.rating;

      document.getElementById("productCreated").value = product.created_at;

      document.getElementById("productPreview").src =
        "http://localhost:8088/webthuctap/frontend-tnc/assets/images/" +
        product.image;

      document.getElementById("productCategory").value = product.category_id;
    });
  });

  document
    .getElementById("closeProductModal")
    ?.addEventListener("click", () => {
      document.getElementById("productModal").classList.remove("show");
    });

  document
    .getElementById("saveProduct")
    ?.addEventListener("click", async () => {
      const formData = new FormData();

      formData.append("id", document.getElementById("productId").value);

      formData.append("name", document.getElementById("productName").value);

      formData.append(
        "category_id",
        document.getElementById("productCategory").value,
      );

      formData.append(
        "short_description",
        document.getElementById("productDescription").value,
      );

      formData.append(
        "old_image",
        document
          .getElementById("productPreview")
          .src.replace(
            "http://localhost:8088/webthuctap/frontend-tnc/assets/images/",
            "",
          ),
      );

      const file = document.getElementById("productImage").files[0];

      if (file) {
        formData.append("image", file);
      }

      const result = await updateProduct(formData);

      if (result.success) {
        alert("Cập nhật thành công");

        document.getElementById("productModal").classList.remove("show");

        allProducts = await getProducts();

        document.getElementById("app").innerHTML = AdminView(
          "product",
          users,
          allProducts,
          adminPackages,
          bookings,
          contacts,
          reviews,
        );

        addAdminEvent();
        addEditProductEvent();
        initAdminSearch();
      } else {
        alert("Cập nhật thất bại");
      }
    });

  document.getElementById("productImage")?.addEventListener("change", (e) => {
    const file = e.target.files[0];

    if (!file) return;

    document.getElementById("productPreview").src = URL.createObjectURL(file);
  });
}

/*chỉnh sửa gói dịch vụ - admin dashboard*/
function addEditPackageEvent() {
  document.querySelectorAll(".edit-package-btn").forEach((btn) => {
    btn.addEventListener("click", async () => {
      console.log("click package");

      const pkg = await getPackageEdit(btn.dataset.id);

      document.getElementById("packageModal").classList.add("show");

      document.getElementById("packageId").value = pkg.id;
      document.getElementById("packageProduct").value = pkg.product_name;
      document.getElementById("packageName").value = pkg.package_name;
      document.getElementById("packagePrice").value = pkg.total_price;
      document.getElementById("packageDuration").value = pkg.duration_time;
    });
  });

  document
    .getElementById("closePackageModal")
    ?.addEventListener("click", () => {
      document.getElementById("packageModal").classList.remove("show");
    });

  document.getElementById("closePackageBtn")?.addEventListener("click", () => {
    document.getElementById("packageModal").classList.remove("show");
  });

  document
    .getElementById("savePackage")
    ?.addEventListener("click", async () => {
      const data = {
        id: document.getElementById("packageId").value,
        package_name: document.getElementById("packageName").value,
        duration_time: document.getElementById("packageDuration").value,
        total_price: document.getElementById("packagePrice").value,
      };

      const result = await updatePackage(data);

      if (result.success) {
        alert("Cập nhật thành công");

        document.getElementById("packageModal").classList.remove("show");

        adminPackages = await getAllPackages();

        document.getElementById("app").innerHTML = AdminView(
          "product_packages",
          users,
          allProducts,
          adminPackages,
          bookings,
          contacts,
          reviews,
        );

        addAdminEvent();
        addEditPackageEvent();
        initAdminSearch();
      } else {
        alert("Cập nhật thất bại");
      }
    });
}

/*banner trang landing*/
function initLandingSlider() {
  const slides = document.querySelectorAll(".banner-slide");
  const dots = document.querySelectorAll(".dot");

  const prev = document.querySelector(".banner-prev");
  const next = document.querySelector(".banner-next");

  let current = 0;

  function show(index) {
    slides.forEach((s) => s.classList.remove("active"));
    dots.forEach((d) => d.classList.remove("active"));

    slides[index].classList.add("active");
    dots[index].classList.add("active");

    current = index;
  }

  function nextSlide() {
    current++;

    if (current >= slides.length) {
      current = 0;
    }

    show(current);
  }

  function prevSlide() {
    current--;

    if (current < 0) {
      current = slides.length - 1;
    }

    show(current);
  }

  let auto = setInterval(nextSlide, 2000);

  function resetAuto() {
    clearInterval(auto);

    auto = setInterval(nextSlide, 2000);
  }

  next.onclick = () => {
    nextSlide();

    resetAuto();
  };

  prev.onclick = () => {
    prevSlide();

    resetAuto();
  };

  dots.forEach((dot) => {
    dot.onclick = () => {
      show(Number(dot.dataset.index));

      resetAuto();
    };
  });
}

function initNewsSlider() {
  const grid = document.querySelector(".news-grid");
  if (!grid) return;

  let isDown = false;
  let startX = 0;
  let scrollLeft = 0;

  // Auto chạy
  let auto = setInterval(() => {
    grid.scrollLeft += 1;

    if (grid.scrollLeft >= grid.scrollWidth - grid.clientWidth) {
      grid.scrollLeft = 0;
    }
  }, 25);

  function restartAuto() {
    clearInterval(auto);

    auto = setInterval(() => {
      grid.scrollLeft += 1;

      if (grid.scrollLeft >= grid.scrollWidth - grid.clientWidth) {
        grid.scrollLeft = 0;
      }
    }, 25);
  }

  grid.addEventListener("mousedown", (e) => {
    isDown = true;
    startX = e.pageX;
    scrollLeft = grid.scrollLeft;

    clearInterval(auto);

    grid.style.cursor = "grabbing";
  });

  window.addEventListener("mouseup", () => {
    if (!isDown) return;

    isDown = false;

    grid.style.cursor = "grab";

    restartAuto();
  });

  grid.addEventListener("mousemove", (e) => {
    if (!isDown) return;

    e.preventDefault();

    const walk = (e.pageX - startX) * 2;

    grid.scrollLeft = scrollLeft - walk;
  });
}

window.addEventListener("hashchange", router);

window.openConsultation = function () {
  // Nếu đang ở trang booking thì chỉ mở modal
  if (location.hash === "#/booking") {
    const modal = document.getElementById("consultModal");

    if (modal) {
      modal.classList.add("show");
    }

    return;
  }

  // Nếu chưa ở booking thì chuyển route
  location.hash = "#/booking";
};

window.contactBtn = function () {
  if (location.hash === "#/marketplace") {
    document.getElementById("contactModal")?.classList.add("show");
    return;
  }

  location.hash = "#/marketplace-contact";
};

renderLayout();
renderHome();
