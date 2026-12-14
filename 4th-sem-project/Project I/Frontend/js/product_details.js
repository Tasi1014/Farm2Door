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
        fetchProductReviews(data.product.product_id, 1);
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
        <div class="detail-rating-summary" id="title-rating-summary">
          <span>Loading ratings...</span>
        </div>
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
          <span class="detail-farmer-badge" id="seller-rating-badge">Verified Local Farmer</span>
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

function escapeHTML(str) {
  if (!str) return "";
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function renderStarsText(rating) {
  const full = Math.round(rating);
  return "★".repeat(Math.max(0, Math.min(5, full))) + "☆".repeat(Math.max(0, 5 - full));
}

function fetchProductReviews(productId, page = 1) {
  fetch(`../../Backend/get_product_reviews.php?product_id=${encodeURIComponent(productId)}&page=${page}&limit=5`)
    .then((res) => res.json())
    .then((data) => {
      if (!data.success) return;

      // 1. Update rating summary near title
      const titleSummary = document.getElementById("title-rating-summary");
      if (titleSummary) {
        if (data.total_reviews > 0) {
          titleSummary.innerHTML = `
            <span class="detail-stars">${renderStarsText(data.avg_product_rating)}</span>
            <span class="detail-rating-score">${Number(data.avg_product_rating).toFixed(1)}</span>
            <span>(${data.total_reviews} ${data.total_reviews === 1 ? "review" : "reviews"})</span>
          `;
        } else {
          titleSummary.innerHTML = `<span>No reviews yet</span>`;
        }
      }

      // 2. Update farmer's live seller_rating inside mint "Sold by" box
      const sellerBadge = document.getElementById("seller-rating-badge");
      if (sellerBadge) {
        sellerBadge.textContent =
          data.seller_review_count > 0
            ? `Verified Local Farmer • ★ ${Number(data.avg_seller_rating).toFixed(1)} Seller Rating`
            : "Verified Local Farmer";
      }

      // 3. Render Customer Reviews section at bottom
      const reviewsSection = document.getElementById("reviews-section");
      const summaryBox = document.getElementById("reviews-summary-box");
      const breakdownBox = document.getElementById("reviews-breakdown");
      const listBox = document.getElementById("reviews-list");
      const paginationBox = document.getElementById("reviews-pagination");

      if (!reviewsSection || !summaryBox || !breakdownBox || !listBox || !paginationBox) return;

      reviewsSection.hidden = false;

      if (data.total_reviews === 0) {
        summaryBox.innerHTML = `<span style="font-size: 14px; color: var(--f2d-on-surface-muted);">No customer ratings yet for this product.</span>`;
      } else {
        summaryBox.innerHTML = `
          <span class="reviews-big-num">${Number(data.avg_product_rating).toFixed(1)}</span>
          <div>
            <div class="detail-stars">${renderStarsText(data.avg_product_rating)}</div>
            <div style="font-size: 13px; color: var(--f2d-on-surface-muted);">
              Based on ${data.total_reviews} ${data.total_reviews === 1 ? "review" : "reviews"}
            </div>
          </div>
        `;
      }

      const total = data.total_reviews || 0;
      breakdownBox.innerHTML = [5, 4, 3, 2, 1]
        .map((star) => {
          const count = data.breakdown[String(star)] || 0;
          const pct = total > 0 ? Math.round((count / total) * 100) : 0;
          return `
            <div class="breakdown-row">
              <span>${star} ★</span>
              <div class="breakdown-bar"><div class="breakdown-fill" style="width:${pct}%"></div></div>
              <span style="min-width:24px; text-align:right;">${count}</span>
            </div>
          `;
        })
        .join("");

      if (data.reviews.length === 0) {
        listBox.innerHTML = `<p style="color: var(--f2d-on-surface-muted); margin: 0;">No customer reviews yet for this product.</p>`;
      } else {
        listBox.innerHTML = data.reviews
          .map((rev) => {
            const dateStr = new Date(rev.created_at).toLocaleDateString("en-US", {
              year: "numeric",
              month: "short",
              day: "numeric",
            });
            return `
              <div class="review-item">
                <div class="review-item-top">
                  <div>
                    <span class="review-buyer">${escapeHTML(rev.buyer_name)}</span>
                    <span class="verified-badge">✓ Verified Purchase</span>
                  </div>
                  <span class="review-date">${dateStr}</span>
                </div>
                <div class="detail-stars">${renderStarsText(rev.product_rating)}</div>
                ${
                  rev.product_review
                    ? `<p class="review-text">${escapeHTML(rev.product_review)}</p>`
                    : ""
                }
              </div>
            `;
          })
          .join("");
      }

      // 4. AJAX Pagination (Previous, 1, 2, 3..., Next) when reviews > 5
      const pag = data.pagination;
      paginationBox.innerHTML = "";
      if (pag && pag.total_pages > 1) {
        const prevBtn = document.createElement("button");
        prevBtn.type = "button";
        prevBtn.className = "rev-page-btn";
        prevBtn.textContent = "Previous";
        prevBtn.disabled = pag.page <= 1;
        prevBtn.addEventListener("click", () => fetchProductReviews(productId, pag.page - 1));
        paginationBox.appendChild(prevBtn);

        for (let i = 1; i <= pag.total_pages; i++) {
          const pBtn = document.createElement("button");
          pBtn.type = "button";
          pBtn.className = `rev-page-btn ${i === pag.page ? "active" : ""}`;
          pBtn.textContent = String(i);
          pBtn.addEventListener("click", () => fetchProductReviews(productId, i));
          paginationBox.appendChild(pBtn);
        }

        const nextBtn = document.createElement("button");
        nextBtn.type = "button";
        nextBtn.className = "rev-page-btn";
        nextBtn.textContent = "Next";
        nextBtn.disabled = pag.page >= pag.total_pages;
        nextBtn.addEventListener("click", () => fetchProductReviews(productId, pag.page + 1));
        paginationBox.appendChild(nextBtn);
      }
    })
    .catch((err) => console.error("Reviews fetch error:", err));
}
