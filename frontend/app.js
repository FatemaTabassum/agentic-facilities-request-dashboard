const API = "http://localhost:8000";

// ── API Status ──────────────────────────────────────────────
async function checkApiStatus() {
  const dot   = document.getElementById("status-dot");
  const label = document.getElementById("status-label");
  try {
    const res = await fetch(`${API}/`);
    if (res.ok) {
      dot.className   = "status-dot online";
      label.textContent = "API Online";
    } else {
      throw new Error();
    }
  } catch {
    dot.className   = "status-dot offline";
    label.textContent = "API Offline";
  }
}

// ── Load Requests ───────────────────────────────────────────
async function loadRequests() {
  const container = document.getElementById("requests-container");
  container.innerHTML = '<div class="loading-state">Loading requests...</div>';

  try {
    const res  = await fetch(`${API}/requests`);
    const data = await res.json();

    if (data.length === 0) {
      container.innerHTML = `
        <div class="empty-state">
          <span>📋</span>
          No requests yet. Submit one to get started.
        </div>`;
      return;
    }

    const sorted = [...data].sort((a, b) => new Date(b.created_at) - new Date(a.created_at));
    container.innerHTML = sorted.map(renderCard).join("");
  } catch {
    container.innerHTML = `
      <div class="error-state">
        Could not load requests. Is the backend running?
      </div>`;
  }
}

// ── Render One Card ─────────────────────────────────────────
function renderCard(req) {
  const date = new Date(req.created_at).toLocaleString("en-US", {
    month: "short", day: "numeric",
    hour: "2-digit", minute: "2-digit",
  });

  return `
    <div class="request-card priority-${req.priority}">
      <div class="card-top">
        <span class="card-id">#${String(req.id).padStart(4, "0")}</span>
        <div class="badges">
          <span class="badge badge-priority-${req.priority}">${req.priority}</span>
          <span class="badge badge-category">${req.category}</span>
        </div>
      </div>
      <p class="card-description">${escapeHtml(req.description)}</p>
      <div class="card-meta">
        <span class="card-unit">→ ${req.assigned_unit}</span>
        <span>${date}</span>
      </div>
    </div>`;
}

// ── Submit Request ──────────────────────────────────────────
async function submitRequest(description, urgency) {
  const res = await fetch(`${API}/requests`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ description, urgency }),
  });

  if (!res.ok) throw new Error(`Server error: ${res.status}`);
  return res.json();
}

// ── Form Handler ────────────────────────────────────────────
document.getElementById("request-form").addEventListener("submit", async (e) => {
  e.preventDefault();

  const description = document.getElementById("description").value.trim();
  const urgency     = document.getElementById("urgency").value;
  const btn         = document.getElementById("submit-btn");
  const btnText     = btn.querySelector(".btn-text");
  const btnLoader   = btn.querySelector(".btn-loader");
  const feedback    = document.getElementById("form-feedback");

  if (!description) return;

  btn.disabled      = true;
  btnText.hidden    = true;
  btnLoader.hidden  = false;
  feedback.hidden   = true;

  try {
    await submitRequest(description, urgency);

    feedback.textContent = "Request submitted and classified successfully.";
    feedback.className   = "feedback success";
    feedback.hidden      = false;

    document.getElementById("description").value = "";
    document.getElementById("urgency").value     = "medium";

    await loadRequests();
  } catch (err) {
    feedback.textContent = `Failed to submit: ${err.message}`;
    feedback.className   = "feedback error";
    feedback.hidden      = false;
  } finally {
    btn.disabled     = false;
    btnText.hidden   = false;
    btnLoader.hidden = true;
  }
});

// ── Refresh Button ──────────────────────────────────────────
document.getElementById("refresh-btn").addEventListener("click", loadRequests);

// ── Utility ─────────────────────────────────────────────────
function escapeHtml(str) {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

// ── Init ────────────────────────────────────────────────────
checkApiStatus();
loadRequests();
