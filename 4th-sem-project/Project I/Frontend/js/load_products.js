document.addEventListener("DOMContentLoaded", () => {
  const productsContainer = document.querySelector(".product-cards");
  const searchInput = document.getElementById("searchInput");
  const priceFilter = document.getElementById("priceFilter");
  const categoryFilter = document.getElementById("categoryFilter");
  const clearButton = document.getElementById("clearFilters");
  const resultsCount = document.getElementById("resultsCount");
  const filterPills = document.querySelectorAll(".filter-pill[data-filter]");

  if (!productsContainer) return;

  // 1. Initial Load from URL Parameters
  const urlParams = new URLSearchParams(window.location.search);
  const initialSearch = urlParams.get("search") || "";
  const initialCategory = urlParams.get("category") || "";

  if (searchInput) {
    searchInput.value = initialSearch;
  }
  if (categoryFilter) categoryFilter.value = initialCategory;

  let activePillCategory = initialCategory;

  // 2. Scroll to products if searching
  if (initialSearch) {
    const prodSection = document.getElementById("scroll-section");
    if (prodSection) {
      setTimeout(() => {
        prodSection.scrollIntoView({ behavior: "smooth" });
      }, 5);
    }
  }

  // Pagination State
  let currentPage = 1;
  const itemsPerPage = 8;
  let totalProducts = 0;

  // Determine Limit (for Home Page)
  const path = window.location.pathname;
  const isHomePage =
    path.includes("Home") || path.endsWith("index.html") || path === "/";
  const limitValue = isHomePage ? 4 : itemsPerPage;

  // Fetch products initially
  fetchProducts(1);

  function fetchProducts(page = 1) {
    currentPage = page;
    const searchTerm = searchInput ? searchInput.value.trim() : "";
    const category = categoryFilter
      ? categoryFilter.value
      : activePillCategory;

    productsContainer.innerHTML =
      "<p style='text-align: center; grid-column: 1 / -1; color: var(--f2d-on-surface-muted);'>Loading products...</p>";

    const url = `../../Backend/get_all_products.php?search=${encodeURIComponent(
      searchTerm
    )}&category=${encodeURIComponent(
      category
    )}&page=${currentPage}&limit=${limitValue}`;

    fetch(url)
      .then((res) => res.json())
      .then((data) => {
        if (data.success) {
          totalProducts = data.total || 0;
          if (
            categoryFilter &&
            (!categoryFilter.options.length ||
              categoryFilter.options.length <= 1)
          ) {
            populateCategoryFilter(data.products);
          }
          renderProducts(data.products);
          if (!isHomePage) updatePaginationControls();
        } else {
          productsContainer.innerHTML =
            "<p style='text-align: center; grid-column: 1 / -1;'>No products found matching your search.</p>";
          if (resultsCount) resultsCount.textContent = "Showing 0 products";
          hidePagination();
        }
      })
      .catch((err) => {
        console.error(err);
        productsContainer.innerHTML =
          "<p style='text-align: center; grid-column: 1 / -1;'>Unable to load products.</p>";
        hidePagination();
      });
  }

  function renderProducts(products) {
    const maxPrice =
      priceFilter && priceFilter.value
        ? parseFloat(priceFilter.value)
        : Infinity;

    const filteredProducts = products.filter(
      (p) => parseFloat(p.price) <= maxPrice
    );

    productsContainer.innerHTML = "";

    if (filteredProducts.length === 0) {
      productsContainer.innerHTML =
        "<p style='text-align: center; grid-column: 1 / -1; color: var(--f2d-on-surface-muted);'>No products found matching your criteria.</p>";
      if (resultsCount) resultsCount.textContent = "Showing 0 products";
      return;
    }

    filteredProducts.forEach((product) => {
      const card = createProductCard(product);
      productsContainer.appendChild(card);
    });

    attachCartListeners();
    if (resultsCount) {
      resultsCount.textContent = `Showing ${filteredProducts.length} products`;
    }
  }

  function createProductCard(product) {
    const card = document.createElement("article");
    card.className = "produce-card";
    card.dataset.category = (product.category || "").toLowerCase();

    const imgSrc = `../../Images/products/${product.image}`;
    const farmerName =
      product.firstName && product.lastName
        ? `${product.firstName} ${product.lastName}`
        : "Local Farmer";
    const stock = parseInt(product.stock_quantity, 10) || 0;
    const isOutOfStock = stock <= 0;
    const priceFormatted = parseFloat(product.price).toFixed(2);

    card.innerHTML = `
      <div class="produce-card-media">
        <img src="${imgSrc}" alt="${product.name}" onerror="this.src='../../Images/logo.png'">
        <span class="produce-card-badge ${isOutOfStock ? "out-of-stock" : ""}">
          ${isOutOfStock ? "OUT OF STOCK" : "IN STOCK"}
        </span>
      </div>
      <div class="produce-card-body">
        <h3 class="produce-card-title">${product.name}</h3>
        <p class="produce-card-farmer">
          <span class="material-symbols-outlined" aria-hidden="true">agriculture</span>
          <span>Sold by: ${farmerName}</span>
        </p>
        <p class="produce-card-price">
          Rs ${priceFormatted} <span class="produce-card-unit">/kg</span>
        </p>
      </div>
      <footer class="produce-card-footer">
        <button
          type="button"
          class="produce-card-btn add-cart-btn"
          data-id="${product.product_id}"
          ${isOutOfStock ? "disabled" : ""}
        >
          ${isOutOfStock ? "OUT OF STOCK" : "ADD TO CART"}
        </button>
      </footer>
    `;

    card.addEventListener("click", (e) => {
      if (!e.target.closest(".add-cart-btn")) {
        window.location.href = `../Product/product_details.html?id=${product.product_id}`;
      }
    });

    return card;
  }

  // Expose shared card builder for product_details.js related produce row
  window.createFarm2DoorProductCard = createProductCard;

  function updatePaginationControls() {
    const totalPages = Math.ceil(totalProducts / itemsPerPage);
    const paginationDiv = document.querySelector(".pagination");
    const prevBtn = document.getElementById("prevPageBtn");
    const nextBtn = document.getElementById("nextPageBtn");
    const pageInfo = document.getElementById("pageInfo");

    if (!paginationDiv) return;

    if (totalPages <= 1) {
      paginationDiv.style.display = "none";
      return;
    }

    paginationDiv.style.display = "flex";

    if (pageInfo) {
      pageInfo.textContent = `Page ${currentPage} of ${totalPages}`;
    }

    if (prevBtn) prevBtn.disabled = currentPage <= 1;
    if (nextBtn) nextBtn.disabled = currentPage >= totalPages;
  }

  function hidePagination() {
    const paginationDiv = document.querySelector(".pagination");
    if (paginationDiv) paginationDiv.style.display = "none";
  }

  document.getElementById("prevPageBtn")?.addEventListener("click", () => {
    if (currentPage > 1) {
      fetchProducts(currentPage - 1);
      scrollToProductsTop();
    }
  });

  document.getElementById("nextPageBtn")?.addEventListener("click", () => {
    const totalPages = Math.ceil(totalProducts / itemsPerPage);
    if (currentPage < totalPages) {
      fetchProducts(currentPage + 1);
      scrollToProductsTop();
    }
  });

  function scrollToProductsTop() {
    const prodSection = document.getElementById("product");
    if (prodSection) prodSection.scrollIntoView({ behavior: "smooth" });
  }

  function attachCartListeners() {
    const newBtns = document.querySelectorAll(".add-cart-btn");
    newBtns.forEach((btn) => {
      btn.addEventListener("click", (e) => {
        if (window.addToCart) {
          window.addToCart(e);
        } else {
          console.warn("Cart script not loaded");
        }
      });
    });
  }

  function populateCategoryFilter(allProductsForRef) {
    if (!categoryFilter || categoryFilter.options.length > 1) return;
    const categories = new Set();
    allProductsForRef.forEach((p) => {
      if (p.category) categories.add(p.category.trim());
    });
    categories.forEach((cat) => {
      const option = document.createElement("option");
      option.value = cat.toLowerCase();
      option.textContent = cat;
      categoryFilter.appendChild(option);
    });
  }

  // Home page category filter pills
  if (filterPills.length > 0) {
    filterPills.forEach((pill) => {
      pill.addEventListener("click", () => {
        activePillCategory = pill.dataset.filter || "";
        filterPills.forEach((p) => p.classList.toggle("active", p === pill));
        fetchProducts(1);
      });
    });
  }

  // Products page filter event listeners
  if (searchInput) {
    searchInput.addEventListener("input", () => fetchProducts(1));
    searchInput.addEventListener("keypress", (e) => {
      if (e.key === "Enter") fetchProducts(1);
    });
  }

  if (categoryFilter) {
    categoryFilter.addEventListener("change", () => fetchProducts(1));
  }

  if (priceFilter) {
    priceFilter.addEventListener("input", () => fetchProducts(1));
  }

  if (clearButton) {
    clearButton.addEventListener("click", () => {
      if (searchInput) searchInput.value = "";
      if (priceFilter) priceFilter.value = "";
      if (categoryFilter) categoryFilter.value = "";
      fetchProducts(1);
    });
  }
});
