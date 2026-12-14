let allOrders = [];
let currentFilter = "dispatched";
let adminOrdersPage = 1;
const ORDERS_PER_PAGE = 4;

document.addEventListener("DOMContentLoaded", () => {
  fetchOrders();
});

function fetchOrders() {
  fetch("../../Backend/get_admin_orders.php")
    .then((res) => res.json())
    .then((data) => {
      if (data.success) {
        allOrders = data.orders;
        renderOrders();
      } else {
        console.error("Failed to fetch orders:", data.message);
      }
    });
}

function setFilter(filter) {
  currentFilter = filter;
  adminOrdersPage = 1;
  renderOrders();
}

function renderOrders() {
  const container = document.getElementById("orders-container");
  container.innerHTML = "";

  const filtered = allOrders.filter((order) => {
    const status = order.order_status.toLowerCase();
    if (currentFilter === "dispatched") return status === "dispatched";
    if (currentFilter === "pickup")
      return status === "received" || status === "ready for pickup";
    if (currentFilter === "collected") return status === "fulfilled";
    if (currentFilter === "cancelled")
      return status === "cancelled" || status === "rejected";
    if (currentFilter === "refunds") {
      const pStatus = (order.p_status || order.payment_status || "").toLowerCase();
      return (
        pStatus === "refunded" ||
        ((status === "cancelled" || status === "rejected") &&
          order.payment_method === "ONLINE" &&
          pStatus === "paid")
      );
    }
    return true;
  });

  const paginationEl = document.getElementById("orders-pagination");
  if (filtered.length === 0) {
    container.innerHTML = `<div class="empty-state">
            <i class="fa-solid fa-clipboard-check"></i>
            <h3>No orders found in this category.</h3>
        </div>`;
    if (paginationEl) paginationEl.innerHTML = "";
    return;
  }

  const totalPages = Math.ceil(filtered.length / ORDERS_PER_PAGE);
  if (adminOrdersPage > totalPages) adminOrdersPage = totalPages;
  const startIdx = (adminOrdersPage - 1) * ORDERS_PER_PAGE;
  const paginatedOrders = filtered.slice(startIdx, startIdx + ORDERS_PER_PAGE);

  paginatedOrders.forEach((order) => {
    const card = document.createElement("div");
    card.className = `order-card ${order.order_status
      .toLowerCase()
      .replace(/ /g, "-")}`;

    let actionsHtml = "";
    if (order.order_status === "Dispatched") {
      actionsHtml = `<button class="btn-detail" onclick="updateStatus(event, ${order.order_id}, 'Received')">Mark as Received</button>`;
    } else if (order.order_status === "Received") {
      actionsHtml = `<button class="btn-detail" onclick="updateStatus(event, ${order.order_id}, 'Ready for Pickup')">Ready for Pickup</button>`;
    } else if (order.order_status === "Ready for Pickup") {
      const fulfillBtnText =
        order.payment_method === "COD"
          ? "Received Cash & Mark Collected"
          : "Mark Collected";
      actionsHtml = `
                <button class="btn-detail" onclick="sendNotification(${order.order_id})">Resend Email</button>
                <button class="btn-detail" onclick="updateStatus(event, ${order.order_id}, 'Fulfilled')">${fulfillBtnText}</button>
            `;
    } else if (
      (order.order_status === "Cancelled" ||
        order.order_status === "Rejected") &&
      order.payment_method === "ONLINE" &&
      (order.p_status === "Paid" || order.payment_status === "Paid")
    ) {
      actionsHtml = `<button class="btn-cancel" onclick="openRefundModal(${order.order_id})">Process Refund</button>`;
    }

    actionsHtml += `<button class="btn-view-items" onclick="viewDetails(${order.order_id})">View Details</button>`;

    card.innerHTML = `
            <div class="order-top">
                <div>
                    <span class="order-id">#${order.order_id}</span>
                    <div class="farmer-tag">Farmer: ${
                      order.items[0]?.farmer_name || "Multiple"
                    }</div>
                </div>
                <span class="status-badge status-${order.order_status
                  .toLowerCase()
                  .replace(/ /g, "-")}">${order.order_status}</span>
            </div>
            <div class="order-body">
                <div class="order-info-row">
                    <strong>Customer:</strong> ${order.shipping_name} (${
                      order.shipping_phone
                    })
                </div>
                <div class="order-info-row">
                    <strong>Total Amount:</strong> Rs. ${order.total_amount}
                </div>
                <div class="order-info-row">
                    <strong>Payment:</strong> <span class="pay-method">${order.payment_method}</span> - ${(order.p_status || order.payment_status || "Pending").toString()}
                </div>
            </div>
            <div class="order-actions">
                ${actionsHtml}
            </div>
        `;
    container.appendChild(card);
  });

  renderOrdersPagination(totalPages);
}

function renderOrdersPagination(totalPages) {
  const paginationEl = document.getElementById("orders-pagination");
  if (!paginationEl) return;
  paginationEl.innerHTML = "";
  if (totalPages <= 1) return;

  const mkBtn = (label, page, disabled, active) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.textContent = label;
    btn.disabled = disabled;
    btn.style.cssText = `padding:7px 14px; border-radius:8px; border:1px solid ${active ? "#008000" : "#d1d5db"}; background:${active ? "#008000" : "#fff"}; color:${active ? "#fff" : "#1f2937"}; font-weight:600; font-size:0.88rem; cursor:${disabled ? "not-allowed" : "pointer"}; opacity:${disabled ? "0.45" : "1"};`;
    if (!disabled) {
      btn.addEventListener("click", () => {
        adminOrdersPage = page;
        renderOrders();
      });
    }
    return btn;
  };

  paginationEl.appendChild(mkBtn("Previous", adminOrdersPage - 1, adminOrdersPage <= 1, false));
  for (let i = 1; i <= totalPages; i++) {
    paginationEl.appendChild(mkBtn(String(i), i, false, i === adminOrdersPage));
  }
  paginationEl.appendChild(mkBtn("Next", adminOrdersPage + 1, adminOrdersPage >= totalPages, false));
}

function updateStatus(e, orderId, status) {
  const btn = e.target;
  const originalText = btn.innerText;

  // Visual feedback: Disable and show loading
  btn.disabled = true;
  btn.innerText = "Processing...";

  fetch("../../Backend/update_admin_order_status.php", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ order_id: orderId, status: status }),
  })
    .then((res) => res.json())
    .then((data) => {
      if (data.success) {
        if (status === "Ready for Pickup") {
          // Change text specifically for the email notification phase
          btn.innerText = "Sending notification...";
          sendNotification(orderId, btn).then(() => {
            fetchOrders();
          });
        } else {
          fetchOrders();
        }
      } else {
        alert(data.message);
        btn.disabled = false;
        btn.innerText = originalText;
      }
    })
    .catch((err) => {
      console.error("Status update error:", err);
      btn.disabled = false;
      btn.innerText = originalText;
    });
}

function sendNotification(orderId, manualBtn = null) {
  // If we have a button passed directly (automated flow) use it,
  // otherwise find it (manual "Resend" flow)
  let btn = manualBtn;

  if (!btn) {
    // Try to find the button if called from "Resend Email" click
    btn = window.event ? window.event.target : null;

    // If still no button, look for it in the UI (fallback)
    if (!btn || !btn.classList.contains("btn-detail")) {
      const cards = document.querySelectorAll(".order-card");
      cards.forEach((card) => {
        if (card.querySelector(".order-id")?.innerText.includes(orderId)) {
          btn = Array.from(card.querySelectorAll("button")).find((b) =>
            b.innerText.includes("Email"),
          );
        }
      });
    }
  }

  const originalText = btn
    ? btn.innerText === "Sending notification..."
      ? "Ready for Pickup"
      : btn.innerText
    : "Resend Email";
  if (btn) {
    btn.innerText = "Sending notification...";
    btn.disabled = true;
  }

  return fetch("../../Backend/send_pickup_notification.php", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ order_id: orderId }),
  })
    .then((res) => {
      // Check if response is OK
      if (!res.ok) {
        throw new Error(`HTTP error! status: ${res.status}`);
      }
      // Clone the response so we can read it twice if needed
      return res
        .clone()
        .json()
        .catch((err) => {
          // If JSON parsing fails, get the text to see what was actually returned
          return res.text().then((text) => {
            console.error("Response was not JSON. Actual response:", text);
            throw new Error(
              "Server returned invalid JSON: " + text.substring(0, 100),
            );
          });
        });
    })
    .then((data) => {
      if (data.success) {
        alert("Success: " + data.message);
        // We do NOT re-enable here immediately if we are going to refresh,
        // but for manual clicks we should. use finally.
      } else {
        alert("Error: " + data.message);
      }
    })
    .catch((err) => {
      console.error("Mail error:", err);
      alert("Failed to send notification: " + err.message);
    })
    .finally(() => {
      if (btn) {
        btn.innerText = originalText;
        btn.disabled = false;
      }
    });
}

let activeRefundOrderId = null;
let activeRefundPaymentId = null;

function openRefundModal(orderId) {
  const order = allOrders.find((o) => o.order_id == orderId);
  activeRefundOrderId = orderId;
  activeRefundPaymentId = order.payment_id;

  const total = parseFloat(order.total_amount);
  const fee = total * 0.1;
  const netRefund = total - fee;

  const info = document.getElementById("refund-info");
  info.innerHTML = `
        <div style="background: #f7f7f7; padding: 15px; border-radius: 8px; border: 1px solid #eee;">
            <p style="margin: 0; display: flex; justify-content: space-between;"><strong>Order Amount:</strong> <span>Rs. ${total.toFixed(
              2,
            )}</span></p>
            <p style="margin: 5px 0; color: #d32f2f; display: flex; justify-content: space-between;"><strong>Processing Charge(10%):</strong> <span>- Rs. ${fee.toFixed(
              2,
            )}</span></p>
            <hr style="border: 0; border-top: 1px solid #ddd; margin: 10px 0;">
            <p style="margin: 0; font-size: 1.1em; color: #4caf50; display: flex; justify-content: space-between;"><strong>Refund Amount:</strong> <span>Rs. ${netRefund.toFixed(
              2,
            )}</span></p>
        </div>
        <p style="font-size: 0.85em; color: #666; margin-top: 10px;">Customer: ${
          order.shipping_name
        }</p>
    `;
  document.getElementById("refundModal").style.display = "flex";
}

function closeRefundModal() {
  document.getElementById("refundModal").style.display = "none";
}

function submitRefund() {
  const btn = document.getElementById("confirmRefundBtn");

  btn.disabled = true;
  btn.innerText = "Processing...";

  fetch("../../Backend/Payments/process_refund.php", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      order_id: activeRefundOrderId,
      payment_id: activeRefundPaymentId,
    }),
  })
    .then((res) => res.json())
    .then((data) => {
      if (data.success) {
        alert(data.message);
        closeRefundModal();
        fetchOrders(); // Refresh list
      } else {
        alert("Refund Failed: " + data.message);
        btn.disabled = false;
        btn.innerText = "Confirm Refund";
      }
    })
    .catch((err) => {
      console.error("Refund error:", err);
      alert("An error occurred while processing the refund.");
      btn.disabled = false;
      btn.innerText = "Confirm Refund";
    });
}

function viewDetails(orderId) {
  console.log("Viewing details for order:", orderId);
  const order = allOrders.find((o) => o.order_id == orderId);
  if (!order) {
    console.error("Order not found in allOrders array:", orderId);
    return;
  }

  const modalDetails = document.getElementById("modal-details");
  modalDetails.innerHTML = `
        <h3><i class="fa-solid fa-receipt"></i> Order Details #${
          order.order_id
        }</h3>
        <div class="detail-grid">
            <div class="detail-section">
                <h4><i class="fa-solid fa-basket-shopping"></i> Items Summary</h4>
                <table class="items-table">
                    <thead>
                        <tr>
                            <th>Product</th>
                            <th>Farmer</th>
                            <th>Qty</th>
                            <th>Subtotal</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${order.items
                          .map(
                            (item) => `
                            <tr>
                                <td>${item.product_name}</td>
                                <td>${item.farmer_name}</td>
                                <td>${item.quantity}</td>
                                <td>Rs. ${item.subtotal}</td>
                            </tr>
                        `,
                          )
                          .join("")}
                    </tbody>
                </table>
            </div>
            <div class="detail-section">
                <h4><i class="fa-solid fa-truck-fast"></i> Shipping Information</h4>
                <p><strong>Recipient:</strong> ${order.shipping_name}</p>
                <p><strong>Contact:</strong> ${order.shipping_phone}</p>
                <p><strong>Address:</strong> ${order.shipping_address}</p>
                <p><strong>Notes:</strong> ${order.shipping_notes || "None"}</p>
            </div>
        </div>
        <div class="detail-grid" style="margin-top:20px;">
            <div class="detail-section">
                <h4><i class="fa-solid fa-credit-card"></i> Payment Details</h4>
                <p><strong>Total Amount:</strong> Rs. ${order.total_amount}</p>
                <p><strong>Method:</strong> ${order.payment_method}</p>
                <p><strong>Status:</strong> <span class="status-badge status-${(order.p_status || order.payment_status || "Pending").toString().toLowerCase()}">${order.p_status || order.payment_status || "Pending"}</span></p>
            </div>
        </div>
    `;
  document.getElementById("orderModal").style.display = "flex";
}

function closeModal() {
  document.getElementById("orderModal").style.display = "none";
}
