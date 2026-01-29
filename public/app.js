const resOut = document.getElementById("resOut");
const booksOut = document.getElementById("booksOut");

const show = d => resOut.textContent = JSON.stringify(d, null, 2);
const goto = id => document.getElementById(id).scrollIntoView({ behavior: "smooth" });

function toggleTheme() {
  document.body.dataset.theme =
    document.body.dataset.theme === "dark" ? "cyber" : "dark";
}

async function loadBooks() {
  booksOut.textContent = "Loading...";
  const r = await fetch("/api/books");
  const d = await r.json();
  booksOut.textContent = JSON.stringify(d, null, 2);
  show(d);
}

async function lookupBook() {
  const id = document.getElementById('searchId').value;
  if (!validateInput('searchId', id && !isNaN(id), "Please enter a valid Book ID")) return;

  try {
    booksOut.textContent = "Searching...";
    const r = await fetch(`/api/books/${id}`);
    const d = await r.json();

    if (r.ok) {
      booksOut.textContent = JSON.stringify(d, null, 2);
      show(d);
      showToast("Book found: " + d.title, "success");
    } else {
      booksOut.textContent = "> Book not found.";
      showToast(d.message || "Book not found", "error");
      show(d);
    }
  } catch (e) {
    booksOut.textContent = "> Error.";
    showToast("Network Error: " + e.message, "error");
  }
}

// === TOAST SYSTEM ===
function showToast(message, type = 'info') {
  const container = document.getElementById('toast-container');
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;

  // Icon based on type
  let icon = '';
  if (type === 'success') icon = '<i data-lucide="check-circle"></i>';
  if (type === 'error') icon = '<i data-lucide="alert-circle"></i>';
  if (type === 'info') icon = '<i data-lucide="info"></i>';

  toast.innerHTML = `
        <span class="toast-icon">${icon}</span>
        <span>${message}</span>
    `;

  container.appendChild(toast);
  lucide.createIcons(); // Render icon

  // Auto remove
  setTimeout(() => {
    toast.classList.add('removing');
    setTimeout(() => toast.remove(), 300);
  }, 4000);
}

// === VALIDATION HELPER ===
function validateInput(id, condition, errorMessage) {
  const el = document.getElementById(id);
  if (!condition) {
    el.classList.add('input-error');
    setTimeout(() => el.classList.remove('input-error'), 800);

    if (errorMessage) showToast(errorMessage, 'error');
    return false;
  }
  el.classList.remove('input-error');
  return true;
}

// === ADMIN ACTIONS ===
const headersAdmin = {
  "Content-Type": "application/json",
  "x-user-role": "admin"
};

async function addBook() {
  const title = document.getElementById('title').value;
  const author = document.getElementById('author').value;
  const stock = document.getElementById('stock').value;

  if (!validateInput('title', title.trim().length > 0, "Title is required")) return;
  if (!validateInput('author', author.trim().length > 0, "Author is required")) return;
  if (!validateInput('stock', stock.trim().length > 0 && !isNaN(stock) && +stock > 0, "Valid stock quantity required")) return;

  try {
    const r = await fetch("/api/books", {
      method: "POST",
      headers: headersAdmin,
      body: JSON.stringify({ title, author, stock: +stock })
    });
    const res = await r.json();

    if (r.ok || res.success) { // Assuming API returns success or status
      showToast("Book added to repository", "success");
      // Clear inputs
      document.getElementById('title').value = '';
      document.getElementById('author').value = '';
      document.getElementById('stock').value = '';
      loadBooks(); // Refresh catalog
    } else {
      showToast(res.message || "Failed to add book", "error");
    }
    show(res); // Keep console log for debug
  } catch (e) {
    showToast("Network Error: " + e.message, "error");
  }
}

async function updateBook() {
  const id = document.getElementById('updateId').value;
  if (!validateInput('updateId', id && !isNaN(id), "Target ID required")) return;

  const body = {};
  const t = document.getElementById('updateTitle').value;
  const a = document.getElementById('updateAuthor').value;
  const s = document.getElementById('updateStock').value;

  if (!t && !a && !s) {
    showToast("No fields to update provided", "error");
    return;
  }

  if (t) body.title = t;
  if (a) body.author = a;
  if (s) {
    if (!validateInput('updateStock', !isNaN(s) && +s >= 0, "Stock cannot be negative")) return;
    body.stock = +s;
  }

  try {
    const r = await fetch(`/api/books/${id}`, {
      method: "PUT",
      headers: headersAdmin,
      body: JSON.stringify(body)
    });
    const res = await r.json();

    if (r.ok || res.success) {
      showToast(`Book ID ${id} updated successfully`, "success");
      loadBooks();
    } else {
      showToast(res.message || "Update failed", "error");
    }
    show(res);
  } catch (e) {
    showToast("Network Error: " + e.message, "error");
  }
}

async function deleteBook() {
  const id = document.getElementById('deleteId').value;
  if (!validateInput('deleteId', id && !isNaN(id), "Target ID required for deletion")) return;

  try {
    const r = await fetch(`/api/books/${id}`, {
      method: "DELETE",
      headers: headersAdmin
    });
    const res = await r.json();

    if (r.ok || res.success) {
      showToast(`Book ID ${id} purged from system`, "success");
      loadBooks();
    } else {
      showToast(res.message || "Delete failed", "error");
    }
    show(res);
  } catch (e) {
    showToast("Network Error: " + e.message, "error");
  }
}

// === USER ACTIONS ===
function useGeo() {
  navigator.geolocation.getCurrentPosition(p => {
    document.getElementById('lat').value = p.coords.latitude;
    document.getElementById('lon').value = p.coords.longitude;
    showToast("Coordinates acquired from satellite", "success");
  }, (err) => {
    showToast("Location access denied: " + err.message, "error");
  });
}

async function borrow() {
  const userId = document.getElementById('userId').value;
  const bookId = document.getElementById('bookId').value;
  const lat = document.getElementById('lat').value;
  const lon = document.getElementById('lon').value;

  if (!validateInput('userId', userId && !isNaN(userId), "User ID required")) return;
  if (!validateInput('bookId', bookId && !isNaN(bookId), "Asset ID required")) return;
  if (!validateInput('lat', lat && !isNaN(lat), "Latitude required")) return;
  if (!validateInput('lon', lon && !isNaN(lon), "Longitude required")) return;

  try {
    const r = await fetch("/api/borrow", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-user-role": "user",
        "x-user-id": userId
      },
      body: JSON.stringify({
        bookId: +bookId,
        latitude: +lat,
        longitude: +lon
      })
    });
    const res = await r.json();

    if (r.ok || res.success) {
      showToast("Asset borrowed successfully", "success");
    } else {
      showToast(res.message || "Borrow transaction failed", "error");
    }
    show(res);
  } catch (e) {
    showToast("Network Error: " + e.message, "error");
  }
}
