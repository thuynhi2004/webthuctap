import Header from "./components/Header.js";
import Footer from "./components/Footer.js";
import HomeView from "./views/HomeView.js";
import {
  getProducts,
  getProductById,
  getPackagesByProductId,
  createConsultRequest,
} from "./services/productService.js";
import ProductDetailView from "./views/ProductDetailView.js";

document.getElementById("header").innerHTML = Header();
document.getElementById("footer").innerHTML = Footer();

let allProducts = [];
let limit = 6;
let currentCategory = "all";
let searchKeyword = "";
let currentTab = "overview"; //chuyển tab trang chi tiết

async function renderHome() {
  allProducts = await getProducts();

  router();
}

async function router() {
  const hash = window.location.hash;

  if (hash.startsWith("#product-detail/")) {
    const id = hash.split("/")[1];

    const product = await getProductById(id);
    const packages = await getPackagesByProductId(id);
    const relatedProducts = allProducts.filter(
      (item) =>
        item.category_id === product.category_id && item.id !== product.id,
    );

    document.getElementById("app").innerHTML = ProductDetailView(
      product,
      currentTab,
      packages,
      relatedProducts,
    );

    addTabEvent();
    addDetailEvent();
    addConsultEvent();
    addConsultSubmitEvent();

    return;
  }

  //Trang chủ
  renderProducts();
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
      const relatedProducts = allProducts.filter(
        (item) =>
          item.category_id === product.category_id && item.id !== product.id,
      );

      document.getElementById("app").innerHTML = ProductDetailView(
        product,
        currentTab,
        packages,
        relatedProducts,
      );

      addTabEvent();
      addDetailEvent();
      addConsultEvent();
      addConsultSubmitEvent();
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

function addConsultSubmitEvent() {
  const btn = document.getElementById("submitConsult");

  if (!btn) return;

  btn.addEventListener("click", async () => {
    const data = {
      full_name: document.getElementById("fullName").value,

      phone: document.getElementById("phone").value,

      company_name: document.getElementById("companyName").value,

      company_email: document.getElementById("companyEmail").value,

      product_id: document.getElementById("productId").value,

      am_code: document.getElementById("amCode").value,

      broker_code: document.getElementById("brokerCode").value,
    };

    // Thêm ở đây
    if (
      !data.full_name ||
      !data.phone ||
      !data.company_name ||
      !data.company_email ||
      !data.product_id
    ) {
      alert("Vui lòng nhập đầy đủ thông tin!");
      return;
    }

    const result = await createConsultRequest(data);

    if (result.success) {
      alert("Đăng ký tư vấn thành công!");

      // Reset form
      document.getElementById("fullName").value = "";
      document.getElementById("phone").value = "";
      document.getElementById("companyName").value = "";
      document.getElementById("companyEmail").value = "";
      document.getElementById("productId").value = "";
      document.getElementById("amCode").value = "";
      document.getElementById("brokerCode").value = "";

      // Đóng popup
      document.getElementById("consultModal").classList.remove("show");
    } else {
      alert("Đăng ký thất bại!");
    }
  });
}

window.addEventListener("hashchange", router);

renderHome();
