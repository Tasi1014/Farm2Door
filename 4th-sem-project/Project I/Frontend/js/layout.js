(function () {
  const path = window.location.pathname.toLowerCase();

  let activePage = "home";
  if (path.includes("/product/")) {
    activePage = "products";
  } else if (path.includes("/about")) {
    activePage = "about";
  } else if (path.includes("/contact")) {
    activePage = "contact";
  } else if (path.includes("/orders/")) {
    activePage = "orders";
  }

  const headerHTML = `
    <header class="f2d-header">
      <div class="f2d-header-inner">
        <div style="display:flex; align-items:center; gap:12px;">
          <button type="button" class="f2d-hamburger" id="hamburger" aria-label="Open menu">
            <span class="material-symbols-outlined" style="font-size:26px;">menu</span>
          </button>
          <a href="../Home/index.html" class="f2d-brand">
            <div class="f2d-brand-emblem">
              <svg width="28" height="28" viewBox="0 0 32 32" fill="none" aria-hidden="true">
                <path d="M8 14C8 10.6863 11.5817 8 16 8C20.4183 8 24 10.6863 24 14" stroke="#008000" stroke-width="2.2" stroke-linecap="round"></path>
                <path d="M5 14H27L24.5 25C24.2 26.2 23.1 27 21.8 27H10.2C8.9 27 7.8 26.2 7.5 25L5 14Z" fill="#E8F5E9" stroke="#008000" stroke-width="2" stroke-linejoin="round"></path>
                <circle cx="12.5" cy="12" r="2.5" fill="#2E9E3B"></circle>
                <circle cx="19.5" cy="12" r="2.5" fill="#E53935"></circle>
                <circle cx="16" cy="10.5" r="2.5" fill="#F59E0B"></circle>
                <path d="M11 19H21M12 22.5H20" stroke="#008000" stroke-width="1.6" stroke-linecap="round"></path>
              </svg>
            </div>
            <div class="f2d-brand-text">
              <span class="f2d-brand-title">FARM2DOOR</span>
              <span class="f2d-brand-sub">EMPOWERING FARMERS</span>
            </div>
          </a>
        </div>

        <nav aria-label="Primary navigation" class="f2d-nav">
          <a href="../Home/index.html" class="f2d-nav-link ${activePage === "home" ? "active" : ""}" ${activePage === "home" ? 'aria-current="page"' : ""}>Home</a>
          <a href="../Product/product.html" class="f2d-nav-link ${activePage === "products" ? "active" : ""}" ${activePage === "products" ? 'aria-current="page"' : ""}>Products</a>
          <a href="../About Us/aboutus.html" class="f2d-nav-link ${activePage === "about" ? "active" : ""}" ${activePage === "about" ? 'aria-current="page"' : ""}>About Us</a>
          <a href="../Contact Us/contactus.html" class="f2d-nav-link ${activePage === "contact" ? "active" : ""}" ${activePage === "contact" ? 'aria-current="page"' : ""}>Contact Us</a>

          <span id="login-link"><a href="../Login/login.html" class="f2d-nav-auth-btn">Login</a></span>
          <span id="signup-link"><a href="../Registration/index.html" class="f2d-nav-auth-btn signup">Sign Up</a></span>

          <div id="profile-link" class="f2d-profile-wrap" style="display: none;">
            <a href="#" id="profile-btn" class="f2d-profile-pill">
              <span class="material-symbols-outlined" aria-hidden="true">account_circle</span>
              <span id="user-name">User</span>
            </a>
            <div class="f2d-profile-dropdown" id="profile-dropdown">
              <a href="../Orders/orders.html"><i class="fa-solid fa-box"></i> My Orders</a>
              <a href="#" id="logout-btn"><i class="fa-solid fa-right-from-bracket"></i> Logout</a>
            </div>
          </div>
        </nav>

        <div class="f2d-header-actions">
          <form role="search" id="header-search-form" class="f2d-search-form">
            <input type="search" id="search" class="f2d-search-input" placeholder="Search for vegetables..." aria-label="Search for vegetables">
            <button type="submit" id="icon" class="f2d-search-btn" aria-label="Search">
              <span class="material-symbols-outlined" aria-hidden="true">search</span>
            </button>
          </form>

          <button type="button" id="cart" class="f2d-cart-btn" title="View Cart" aria-label="Shopping cart">
            <span class="material-symbols-outlined" aria-hidden="true">shopping_cart</span>
            <span id="cart-count" class="f2d-cart-badge">0</span>
          </button>
        </div>
      </div>
    </header>
  `;

  const footerHTML = `
    <footer class="f2d-footer">
      <div class="f2d-footer-inner">
        <span>Farm2Door Nepal &mdash; Empowering Local Farmers</span>
        <span>Direct-from-farm organic produce delivered across Kathmandu Valley</span>
      </div>
    </footer>
  `;

  const sidebarHTML = `
    <div class="sidebar">
      <h2>Farm2Door</h2>
      <ul class="sidebar-links">
        <li><a href="../Home/index.html" class="${activePage === "home" ? "active" : ""}"><i class="fa-solid fa-house"></i> Home</a></li>
        <li><a href="../Product/product.html" class="${activePage === "products" ? "active" : ""}"><i class="fa-solid fa-basket-shopping"></i> Products</a></li>
        <li><a href="../About Us/aboutus.html" class="${activePage === "about" ? "active" : ""}"><i class="fa-solid fa-circle-info"></i> About Us</a></li>
        <li><a href="../Contact Us/contactus.html" class="${activePage === "contact" ? "active" : ""}"><i class="fa-solid fa-envelope"></i> Contact Us</a></li>
      </ul>
    </div>
    <div class="sidebar-overlay"></div>
  `;

  const headerSlot = document.getElementById("f2d-header-slot");
  if (headerSlot) {
    headerSlot.outerHTML = headerHTML;
  } else {
    const existingHeader = document.querySelector("header");
    if (existingHeader) existingHeader.outerHTML = headerHTML;
    else document.body.insertAdjacentHTML("afterbegin", headerHTML);
  }

  const footerSlot = document.getElementById("f2d-footer-slot");
  if (footerSlot) {
    footerSlot.outerHTML = footerHTML;
  } else {
    const existingFooter = document.querySelector("footer");
    if (existingFooter) existingFooter.outerHTML = footerHTML;
    else document.body.insertAdjacentHTML("beforeend", footerHTML);
  }

  if (!document.querySelector(".sidebar")) {
    document.body.insertAdjacentHTML("beforeend", sidebarHTML);
  }

  // Header search handler across all pages
  const headerSearchForm = document.getElementById("header-search-form");
  const headerSearchInput = document.getElementById("search");
  if (headerSearchForm && headerSearchInput) {
    const urlParams = new URLSearchParams(window.location.search);
    const currentSearch = urlParams.get("search");
    if (currentSearch) headerSearchInput.value = currentSearch;

    headerSearchForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const query = headerSearchInput.value.trim();
      const productsSearchInput = document.getElementById("searchInput");
      if (productsSearchInput && activePage === "products") {
        productsSearchInput.value = query;
        productsSearchInput.dispatchEvent(new Event("input"));
        productsSearchInput.dispatchEvent(new KeyboardEvent("keypress", { key: "Enter" }));
      } else if (query) {
        window.location.href = `../Product/product.html?search=${encodeURIComponent(query)}`;
      } else {
        window.location.href = "../Product/product.html";
      }
    });
  }
})();
