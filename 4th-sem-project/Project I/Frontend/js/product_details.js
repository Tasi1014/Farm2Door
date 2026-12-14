document.addEventListener("DOMContentLoaded", () => {
  const params = new URLSearchParams(window.location.search);
  const productId = params.get("id");

  if (!productId) {
    alert("No product specified.");
    window.location.href = "product.html";
    return;
  }

  fetchProductDetails(productId);
});

function fetchProductDetails(id) {
  const container = document.getElementById("details-container");

  fetch(`../../Backend/get_all_products.php?id=${encodeURIComponent(id)}`)
    .then((res) => res.json())
    .then((data) => {
      if (data.success && data.product) {
        renderProductDetails(data.product);
        fetchRelatedProducts(data.product);
      } else {
        container.innerHTML = "<p>Product not found.</p>";
      }
    })
    .catch((err) => {
      console.error(err);
      container.innerHTML = "<p>Error loading product details.</p>";
    });
}

function renderProductDetails(product) {
  const container = document.getElementById("details-container");
  const breadcrumb = document.getElementById("detail-breadcrumb");

  const farmerName =
    product.firstName && product.lastName
      ? `${product.firstName} ${product.lastName}`
      : "Local Farmer";
  const categoryName = product.category || "Produce";
  const priceFormatted = parseFloat(product.price).toFixed(2);
  const stock = parseInt(product.stock_quantity, 10) || 0;
  const isOutOfStock = stock <= 0;

  document.title = `${product.name} — Farm2Door`;

  if (breadcrumb) {
    breadcrumb.innerHTML = `
      <a href="../Home/index.html">Home</a>
      <span aria-hidden="true">/</span>
      <a href="product.html">Products</a>
      <span aria-hidden="true">/</span>
      <a href="product.html?category=${encodeURIComponent(categoryName.toLowerCase())}" style="text-transform: capitalize;">${categoryName}</a>
      <span aria-hidden="true">/</span>
      <span class="current" aria-current="page">${product.name}</span>
    `;
  }

  let stockClass = "detail-stock";
  let stockIcon = "check_circle";
  let stockText = `In Stock (${stock} kg available)`;

  if (isOutOfStock) {
    stockClass = "detail-stock out";
    stockIcon = "cancel";
    stockText = "Out of Stock";
  } else if (stock < (parseInt(product.threshold, 10) || 5)) {
    stockClass = "detail-stock low";
    stockIcon = "warning";
    stockText = `Low Stock (${stock} kg left)`;
  }

  container.innerHTML = `
    <div class="detail-stage">
      <img
        id="main-product-img"
        src="../../Images/products/${product.image}"
        alt="${product.name}"
        onerror="this.src='../../Images/logo.png'"
      />
      <div class="detail-zoom-pill">
        <span class="material-symbols-outlined" aria-hidden="true">zoom_in</span>
        <span>Hover to zoom</span>
      </div>
    </div>

    <div class="detail-info">
      <span class="detail-cat-pill">${categoryName}</span>

      <div>
        <h1 class="detail-title">${product.name}</h1>
        <p class="detail-subtitle">${product.description || "Freshly harvested farm produce, delivered direct from local growers."}</p>
      </div>

      <div class="detail-price-wrap">
        <div class="detail-price-row">
          <span class="detail-price">Rs ${priceFormatted}</span>
          <span class="detail-price-unit">/kg</span>
        </div>
        <span class="detail-tax-note">Inclusive of all taxes</span>
      </div>

      <div class="detail-farmer-box">
        <div class="detail-farmer-avatar">
          <span class="material-symbols-outlined" aria-hidden="true">person</span>
        </div>
        <div class="detail-farmer-meta">
          <span class="detail-farmer-label">SOLD BY</span>
          <span class="detail-farmer-name">${farmerName}</span>
          <span class="detail-farmer-badge">Verified Local Farmer</span>
        </div>
      </div>

      <div class="${stockClass}">
        <span class="material-symbols-outlined" aria-hidden="true">${stockIcon}</span>
        <span>${stockText}</span>
      </div>

      <div class="detail-stepper-row">
        <span class="detail-stepper-label">Quantity (kg)</span>
        <div class="detail-stepper">
          <button type="button" id="qty-minus" aria-label="Decrease quantity" ${isOutOfStock ? "disabled" : ""}>
            <span class="material-symbols-outlined" aria-hidden="true">remove</span>
          </button>
          <input
            type="number"
            id="qty-input"
            value="1"
            min="1"
            max="${stock > 0 ? stock : 1}"
            readonly
            aria-label="Quantity in kilograms"
          />
          <button type="button" id="qty-plus" aria-label="Increase quantity" ${isOutOfStock ? "disabled" : ""}>
            <span class="material-symbols-outlined" aria-hidden="true">add</span>
          </button>
        </div>
      </div>

      <div class="detail-cta-grid">
        <button
          type="button"
          class="detail-btn-primary add-cart-btn"
          data-id="${product.product_id}"
          id="add-to-cart-action"
          ${isOutOfStock ? "disabled" : ""}
        >
          <span class="material-symbols-outlined" aria-hidden="true">shopping_cart</span>
          <span>${isOutOfStock ? "Out of Stock" : "Add to Cart"}</span>
        </button>
        <a href="product.html" class="detail-btn-secondary">Continue Shopping</a>
      </div>
    </div>
  `;

  if (!isOutOfStock) {
    const minusBtn = document.getElementById("qty-minus");
    const plusBtn = document.getElementById("qty-plus");
    const qtyInput = document.getElementById("qty-input");
    const addBtn = document.getElementById("add-to-cart-action");

    function syncButtons() {
      const val = parseInt(qtyInput.value, 10) || 1;
      minusBtn.disabled = val <= 1;
      plusBtn.disabled = val >= stock;
    }

    minusBtn.addEventListener("click", () => {
      const val = parseInt(qtyInput.value, 10) || 1;
      if (val > 1) {
        qtyInput.value = val - 1;
        syncButtons();
      }
    });

    plusBtn.addEventListener("click", () => {
      const val = parseInt(qtyInput.value, 10) || 1;
      if (val < stock) {
        qtyInput.value = val + 1;
        syncButtons();
      }
    });

    syncButtons();

    addBtn.addEventListener("click", (e) => {
      const qty = parseInt(qtyInput.value, 10) || 1;
      if (window.addToCart) {
        window.addToCart(e, qty);
      } else {
        console.error("Cart function missing");
      }
    });
  }

  // Populate Below-the-Fold Tabs
  const tabsSection = document.getElementById("detail-tabs-section");
  const panelDesc = document.getElementById("panel-description");
  const panelFarmer = document.getElementById("panel-farmer");
  const panelStorage = document.getElementById("panel-storage");

  if (tabsSection && panelDesc && panelFarmer && panelStorage) {
    panelDesc.textContent =
      product.description ||
      "Freshly harvested farm produce grown locally without middlemen.";
    panelFarmer.textContent = `Cultivated and supplied directly by ${farmerName}. Every purchase supports verified local farmers on Farm2Door.`;
    panelStorage.textContent =
      "Store in a cool, dry place or breathable bag in your refrigerator crisper drawer. Rinse thoroughly just before cooking for best freshness.";
    tabsSection.hidden = false;

    const tabs = document.querySelectorAll(".detail-tab");
    const panels = document.querySelectorAll(".detail-panel");
    tabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        const targetId = tab.getAttribute("aria-controls");
        tabs.forEach((t) => {
          const active = t === tab;
          t.classList.toggle("active", active);
          t.setAttribute("aria-selected", active ? "true" : "false");
        });
        panels.forEach((p) => {
          p.hidden = p.id !== targetId;
        });
      });
    });
  }
}

function fetchRelatedProducts(currentProduct) {
  const relatedSection = document.getElementById("related-section");
  const relatedTitle = document.getElementById("related-title");
  const relatedGrid = document.getElementById("related-grid");
  if (!relatedSection || !relatedGrid) return;

  fetch("../../Backend/get_all_products.php?page=1&limit=20")
    .then((res) => res.json())
    .then((data) => {
      if (!data.success || !Array.isArray(data.products)) return;

      const others = data.products.filter(
        (p) => String(p.product_id) !== String(currentProduct.product_id)
      );
      const sameFarmer = others.filter(
        (p) => String(p.farmer_id) === String(currentProduct.farmer_id)
      );
      const list = (sameFarmer.length > 0 ? sameFarmer : others).slice(0, 4);

      if (list.length === 0) return;

      const farmerName =
        currentProduct.firstName && currentProduct.lastName
          ? `${currentProduct.firstName} ${currentProduct.lastName}`
          : "Local Farmers";

      if (relatedTitle) {
        relatedTitle.textContent =
          sameFarmer.length > 0
            ? `More Fresh Produce from ${farmerName}`
            : "More Fresh Produce";
      }

      relatedGrid.innerHTML = "";
      list.forEach((prod) => {
        const card = buildSharedCard(prod);
        relatedGrid.appendChild(card);
      });

      relatedGrid.querySelectorAll(".add-cart-btn").forEach((btn) => {
        btn.addEventListener("click", (e) => {
          if (window.addToCart) window.addToCart(e);
        });
      });

      relatedSection.hidden = false;
    })
    .catch((err) => console.error("Related products error:", err));
}

function buildSharedCard(product) {
  const card = document.createElement("article");
  card.className = "produce-card";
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
      window.location.href = `product_details.html?id=${product.product_id}`;
    }
  });

  return card;
}
