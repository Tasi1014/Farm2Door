document.addEventListener("DOMContentLoaded", () => {
  const ordersContainer = document.getElementById("orders-container");
  const tabBtns = document.querySelectorAll(".tab-btn");
  const modal = document.getElementById("order-modal");
  const closeModal = document.querySelector(".close-modal");
  const detailsContent = document.getElementById("order-details-content");

  let allOrders = [];
  let currentTab = "all";
  let currentPage = 1;
  const ORDERS_PER_PAGE = 8;

  // Initial Fetch
  fetchOrders();

  // Tab Switching
  tabBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      tabBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      currentTab = btn.dataset.tab;
      currentPage = 1;
      renderOrders(currentTab);
    });
  });

  // Modal Closing
  closeModal.onclick = () => (modal.style.display = "none");
  window.onclick = (event) => {
    if (event.target == modal) modal.style.display = "none";
  };

  async function fetchOrders() {
    try {
      const response = await fetch("../../Backend/get_user_orders.php");
      const data = await response.json();

      if (data.success) {
        allOrders = data.orders;
        renderOrders("all");
      } else {
        ordersContainer.innerHTML = `<div class="empty-state">
                    <i class="fa-solid fa-circle-exclamation"></i>
                    <h3>${data.message}</h3>
                    <a href="../Login/login.html" class="btn">Login Now</a>
                </div>`;
      }
    } catch (error) {
      console.error("Fetch error:", error);
      ordersContainer.innerHTML = `<p style="text-align:center; padding: 50px;">Error connecting to server. Please try again later.</p>`;
    }
  }

  function renderOrders(filter) {
    let filtered = allOrders;

    if (filter === "to-pay") {
      filtered = allOrders.filter(
        (o) =>
          o.payment_method === "COD" &&
          !["Fulfilled", "Cancelled", "Rejected"].includes(o.order_status),
      );
    } else if (filter === "to-receive") {
      const activeStatuses = [
        "Pending",
        "Processing",
        "Dispatched",
        "Received",
        "Ready for Pickup",
      ];
      filtered = allOrders.filter((o) =>
        activeStatuses.includes(o.order_status),
      );
    } else if (filter === "completed") {
      filtered = allOrders.filter((o) => o.order_status === "Fulfilled");
    } else if (filter === "cancelled") {
      filtered = allOrders.filter(
        (o) => o.order_status === "Cancelled" || o.order_status === "Rejected",
      );
    }

    const paginationEl = document.getElementById("orders-pagination");
    if (filtered.length === 0) {
      if (paginationEl) paginationEl.innerHTML = "";
      if (allOrders.length === 0) {
        ordersContainer.innerHTML = `<div class="empty-state">
                  <i class="fa-solid fa-box-open"></i>
                  <h3>You haven't placed any orders yet.</h3>
                  <p>Support your local farmers and fill your cart!</p>
                  <a href="../Product/product.html" class="btn">Start Shopping</a>
              </div>`;
      } else {
        let message = "No orders found in this category.";
        if (filter === "to-pay")
          message = "You have no pending payments. Great!";
        if (filter === "to-receive")
          message = "No orders are currently on their way.";
        if (filter === "completed") message = "No completed orders yet.";
        if (filter === "cancelled") message = "No cancelled orders.";

        ordersContainer.innerHTML = `<div class="empty-state">
                  <i class="fa-solid fa-clipboard-check"></i>
                  <h3>${message}</h3>
                  <p>Check the "All" tab to see your full order history.</p>
              </div>`;
      }
      return;
    }

    const totalPages = Math.ceil(filtered.length / ORDERS_PER_PAGE);
    if (currentPage > totalPages) currentPage = totalPages;
    const startIdx = (currentPage - 1) * ORDERS_PER_PAGE;
    const paginatedOrders = filtered.slice(startIdx, startIdx + ORDERS_PER_PAGE);

    ordersContainer.innerHTML = paginatedOrders
      .map((order) => {
        const orderDate = new Date(order.order_date).toLocaleDateString(
          "en-US",
          {
            year: "numeric",
            month: "short",
            day: "numeric",
          },
        );

        // Smart Status Labeling
        let displayStatus = order.order_status;
        let p_status = order.p_status || order.payment_status; // Handle both aliased and non-aliased
        let statusClass = order.order_status.toLowerCase().replace(/ /g, "-");

        if (p_status === "Refunded") {
          displayStatus = "Refunded";
          statusClass = "refunded";
        }

        return `
            <div class="order-card status-border-${statusClass}">
                <div class="order-top">
                    <div>
                        <p class="order-id">#${
                          order.transaction_uuid || order.order_id
                        }</p>
                        <p class="order-date">${orderDate}</p>
                    </div>
                    <span class="status-badge status-${statusClass}">${displayStatus}</span>
                </div>
                <div class="order-info">
                    <p class="order-total">Rs ${order.total_amount}</p>
                    <div class="order-actions">
                        ${
                          order.order_status === "Fulfilled" &&
                          order.item_count === 1 &&
                          order.single_item
                            ? `<span id="card-review-cell-${order.single_item.item_id}">
                                ${
                                  order.single_item.review_id
                                    ? `<span class="reviewed-badge">★ ${Number(order.single_item.product_rating).toFixed(1)} Reviewed</span>`
                                    : `<button type="button" class="btn-rate" onclick='openReviewModal(${JSON.stringify({
                                        item_id: order.single_item.item_id,
                                        product_name: order.single_item.product_name,
                                        image: order.single_item.image,
                                        farmer_name: order.single_item.farmer_name || "Local Farmer",
                                      })})'>Rate &amp; Review</button>`
                                }
                              </span>`
                            : ""
                        }
                        <button class="btn-detail" onclick="viewDetails(${
                          order.order_id
                        })">View Items</button>
                        ${
                          order.order_status === "Processing" ||
                          order.order_status === "Pending"
                            ? `<button class="btn-cancel" onclick="cancelOrder(${order.order_id})">Cancel</button>`
                            : ""
                        }
                    </div>
                </div>
            </div>
        `;
      })
      .join("");

    if (paginationEl) {
      paginationEl.innerHTML = "";
      if (totalPages > 1) {
        const mkBtn = (label, page, disabled, active) => {
          const btn = document.createElement("button");
          btn.type = "button";
          btn.textContent = label;
          btn.disabled = disabled;
          btn.style.cssText = `padding:7px 14px; border-radius:8px; border:1px solid ${active ? "#008000" : "#d1d5db"}; background:${active ? "#008000" : "#fff"}; color:${active ? "#fff" : "#1f2937"}; font-weight:600; font-size:0.88rem; cursor:${disabled ? "not-allowed" : "pointer"}; opacity:${disabled ? "0.45" : "1"};`;
          if (!disabled) {
            btn.addEventListener("click", () => {
              currentPage = page;
              renderOrders(filter);
            });
          }
          return btn;
        };
        paginationEl.appendChild(mkBtn("Previous", currentPage - 1, currentPage <= 1, false));
        for (let i = 1; i <= totalPages; i++) {
          paginationEl.appendChild(mkBtn(String(i), i, false, i === currentPage));
        }
        paginationEl.appendChild(mkBtn("Next", currentPage + 1, currentPage >= totalPages, false));
      }
    }
  }

  window.viewDetails = async (orderId) => {
    // Show modal with loading
    detailsContent.innerHTML = "<p>Loading details...</p>";
    modal.style.display = "flex";

    try {
      const response = await fetch(
        `../../Backend/get_order_items.php?order_id=${orderId}`,
      );
      const data = await response.json();

      if (data.success) {
        const order = allOrders.find((o) => o.order_id == orderId);
        const isFulfilled = order && order.order_status === "Fulfilled";

        detailsContent.innerHTML = `
                <div class="detail-section">
                    <h3>Items in Order</h3>
                    <table class="order-items-table">
                        <thead>
                            <tr>
                                <th>Product</th>
                                <th>Price</th>
                                <th>Qty</th>
                                <th>Subtotal</th>
                                ${isFulfilled ? "<th>Review</th>" : ""}
                            </tr>
                        </thead>
                        <tbody>
                            ${data.items
                              .map(
                                (item) => `
                                <tr>
                                    <td>
                                        <div style="display:flex; align-items:center; gap: 10px;">
                                            <img src="../../Images/products/${item.image}" class="item-img" alt="${item.product_name}">
                                            <span>${item.product_name}</span>
                                        </div>
                                    </td>
                                    <td>Rs ${item.price_per_unit}</td>
                                    <td>${item.quantity}</td>
                                    <td>Rs ${item.subtotal}</td>
                                    ${
                                      isFulfilled
                                        ? `<td id="review-cell-${item.item_id}">
                                            ${
                                              item.review_id
                                                ? `<span class="reviewed-badge">★ ${Number(item.product_rating).toFixed(1)} Reviewed</span>`
                                                : `<button type="button" class="btn-rate" onclick='openReviewModal(${JSON.stringify({
                                                    item_id: item.item_id,
                                                    product_name: item.product_name,
                                                    image: item.image,
                                                    farmer_name: item.farmer_name || "Local Farmer",
                                                  })})'>Rate &amp; Review</button>`
                                            }
                                          </td>`
                                        : ""
                                    }
                                </tr>
                            `,
                              )
                              .join("")}
                        </tbody>
                    </table>
                </div>

                <div class="detail-section">
                    <h3>Shipping Information</h3>
                    <div class="shipping-grid">
                        <div class="info-group">
                            <label>Recipient Name</label>
                            <p>${order.shipping_name}</p>
                        </div>
                        <div class="info-group">
                            <label>Phone Number</label>
                            <p>${order.shipping_phone}</p>
                        </div>
                        <div class="info-group" style="grid-column: span 2;">
                            <label>Delivery Address</label>
                            <p>${order.shipping_address}</p>
                        </div>
                        ${
                          order.shipping_notes
                            ? `<div class="info-group" style="grid-column: span 2;">
                                <label>Notes</label>
                                <p>${order.shipping_notes}</p>
                            </div>`
                            : ""
                        }
                    </div>
                </div>

                <div class="detail-section">
                    <h3>Payment Details</h3>
                    <div class="shipping-grid">
                        <div class="info-group">
                            <label>Payment Method</label>
                            <p>${order.payment_method}</p>
                        </div>
                        <div class="info-group">
                            <label>Transaction ID</label>
                            <p>${order.transaction_id || "N/A"}</p>
                        </div>
                        <div class="info-group">
                            <label>Payment Status</label>
                            <p>${order.p_status || order.payment_status || "Pending"}</p>
                        </div>
                        <div class="info-group">
                            <label>Amount Paid</label>
                            <p>Rs ${order.amount_paid}</p>
                        </div>
                    </div>
                </div>
            `;
      }
    } catch (error) {
      console.error("Error fetching items:", error);
      detailsContent.innerHTML = "<p>Error loading order items.</p>";
    }
  };

  window.cancelOrder = async (orderId) => {
    if (!confirm("Are you sure you want to cancel this order?")) return;

    try {
      const response = await fetch("../../Backend/cancel_order.php", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ order_id: orderId }),
      });
      const data = await response.json();

      if (data.success) {
        alert("Order cancelled successfully.");
        fetchOrders(); // Refresh
      } else {
        alert("Error: " + data.message);
      }
    } catch (error) {
      console.error("Cancel error:", error);
      alert("Failed to connect to server.");
    }
  };

  // --- Rate & Review Modal Logic ---
  const reviewModal = document.getElementById("review-modal");
  const closeReviewModal = document.getElementById("close-review-modal");
  const reviewForm = document.getElementById("review-form");
  const reviewError = document.getElementById("review-error");
  let selectedProductRating = 0;
  let selectedSellerRating = 0;

  function setupStarPicker(containerId, onSelect) {
    const picker = document.getElementById(containerId);
    if (!picker) return;
    const buttons = picker.querySelectorAll("button");

    const paint = (val, cls) => {
      buttons.forEach((btn) => {
        const bVal = Number(btn.dataset.val);
        btn.classList.toggle(cls, bVal <= val);
      });
    };

    buttons.forEach((btn) => {
      const val = Number(btn.dataset.val);
      btn.addEventListener("mouseenter", () => paint(val, "hovered"));
      btn.addEventListener("mouseleave", () => paint(0, "hovered"));
      btn.addEventListener("click", () => {
        onSelect(val);
        paint(val, "active");
      });
    });
  }

  setupStarPicker("product-star-picker", (val) => {
    selectedProductRating = val;
  });
  setupStarPicker("seller-star-picker", (val) => {
    selectedSellerRating = val;
  });

  window.openReviewModal = (item) => {
    selectedProductRating = 0;
    selectedSellerRating = 0;
    document
      .querySelectorAll("#product-star-picker button, #seller-star-picker button")
      .forEach((b) => b.classList.remove("active", "hovered"));

    document.getElementById("rev-item-id").value = item.item_id;
    document.getElementById("rev-prod-img").src = `../../Images/products/${item.image}`;
    document.getElementById("rev-prod-name").textContent = item.product_name;
    document.getElementById("rev-farmer-name").textContent = `Sold by: ${item.farmer_name}`;
    document.getElementById("rev-message").value = "";
    reviewError.style.display = "none";
    reviewError.textContent = "";
    reviewModal.style.display = "flex";
  };

  if (closeReviewModal) {
    closeReviewModal.onclick = () => (reviewModal.style.display = "none");
  }
  window.addEventListener("click", (event) => {
    if (event.target === reviewModal) reviewModal.style.display = "none";
  });

  if (reviewForm) {
    reviewForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const itemId = Number(document.getElementById("rev-item-id").value);
      const message = document.getElementById("rev-message").value.trim();
      const submitBtn = document.getElementById("submit-review-btn");

      if (selectedProductRating < 1 || selectedSellerRating < 1) {
        reviewError.textContent = "Please select both a product rating and a seller rating.";
        reviewError.style.display = "block";
        return;
      }

      reviewError.style.display = "none";
      submitBtn.disabled = true;
      submitBtn.textContent = "Submitting...";

      try {
        const res = await fetch("../../Backend/submit_review.php", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            item_id: itemId,
            product_rating: selectedProductRating,
            seller_rating: selectedSellerRating,
            product_review: message,
          }),
        });
        const data = await res.json();

        if (data.success) {
          reviewModal.style.display = "none";
          const badgeHtml = `<span class="reviewed-badge">★ ${Number(selectedProductRating).toFixed(1)} Reviewed</span>`;
          const cell = document.getElementById(`review-cell-${itemId}`);
          if (cell) cell.innerHTML = badgeHtml;
          const cardCell = document.getElementById(`card-review-cell-${itemId}`);
          if (cardCell) cardCell.innerHTML = badgeHtml;
        } else {
          reviewError.textContent = data.message || "Could not submit review.";
          reviewError.style.display = "block";
        }
      } catch (err) {
        console.error("Submit review error:", err);
        reviewError.textContent = "Network error. Please try again.";
        reviewError.style.display = "block";
      } finally {
        submitBtn.disabled = false;
        submitBtn.textContent = "Submit Review";
      }
    });
  }
});
