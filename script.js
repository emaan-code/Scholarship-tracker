const form = document.getElementById("scholarship-form");
const list = document.getElementById("application-list");
const searchInput = document.getElementById("search");
const statusFilter = document.getElementById("status-filter");
const sortSelect = document.getElementById("sort");
const totalCount = document.getElementById("total-count");
const upcomingCount = document.getElementById("upcoming-count");
const submittedCount = document.getElementById("submitted-count");
const submitButton = form.querySelector('button[type="submit"]');

const STORAGE_KEY = "scholarshipTrackerOpportunities";

let scholarships = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
let editingId = null;

function save() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(scholarships));
}

function statusClass(status) {
  return status.toLowerCase().replace(/ /g, "-");
}

function deadlineInfo(deadline) {
  if (!deadline) return { text: "No deadline added", className: "" };

  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const deadlineDate = new Date(deadline + "T00:00:00");
  const diffDays = Math.round((deadlineDate - today) / (1000 * 60 * 60 * 24));

  if (diffDays < 0) return { text: `Overdue by ${Math.abs(diffDays)} day(s) • ${deadline}`, className: "overdue" };
  if (diffDays === 0) return { text: `Due today • ${deadline}`, className: "due-today" };
  return { text: `${diffDays} day(s) remaining • ${deadline}`, className: "" };
}

function updateCounts() {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const in30Days = new Date(today);
  in30Days.setDate(today.getDate() + 30);

  totalCount.textContent = scholarships.length;

  const upcoming = scholarships.filter((item) => {
    if (!item.deadline) return false;
    const d = new Date(item.deadline + "T00:00:00");
    return d >= today && d <= in30Days;
  });
  upcomingCount.textContent = upcoming.length;

  const submitted = scholarships.filter((item) =>
    ["Submitted", "Awaiting result", "Accepted", "Rejected"].includes(item.status)
  );
  submittedCount.textContent = submitted.length;
}

function getFilteredList() {
  const searchText = searchInput.value.toLowerCase().trim();
  const filterStatus = statusFilter.value;
  const sortBy = sortSelect.value;

  let filtered = scholarships.filter((item) => {
    const matchesStatus = filterStatus === "all" || item.status === filterStatus;
    const combined = `${item.name} ${item.country} ${item.university} ${item.programme} ${item.funding} ${item.status} ${item.notes}`.toLowerCase();
    const matchesSearch = !searchText || combined.includes(searchText);
    return matchesStatus && matchesSearch;
  });

  if (sortBy === "deadline") {
    filtered.sort((a, b) => {
      if (!a.deadline) return 1;
      if (!b.deadline) return -1;
      return new Date(a.deadline) - new Date(b.deadline);
    });
  } else if (sortBy === "name") {
    filtered.sort((a, b) => a.name.localeCompare(b.name));
  } else if (sortBy === "newest") {
    filtered.sort((a, b) => b.createdAt - a.createdAt);
  }

  return filtered;
}

function render() {
  const items = getFilteredList();
  list.innerHTML = "";
  updateCounts();

  if (items.length === 0) {
    const empty = document.createElement("li");
    empty.className = "empty-state";
    empty.textContent = scholarships.length === 0
      ? "Your saved scholarship opportunities will appear here."
      : "No scholarships found. Try a different search or filter.";
    list.appendChild(empty);
    return;
  }

  items.forEach((item) => {
    const li = document.createElement("li");
    li.className = "application-card";

    const info = deadlineInfo(item.deadline);

    li.innerHTML = `
      <div class="application-top">
        <div class="application-heading">
          <h3>${item.name}</h3>
          <p class="application-meta">${item.country}${item.university ? " • " + item.university : ""}</p>
          ${item.programme ? `<p class="application-detail">${item.programme}</p>` : ""}
          ${item.funding ? `<p class="application-funding">Funding: ${item.funding}</p>` : ""}
          <p class="application-deadline ${info.className}">${info.text}</p>
          ${item.notes ? `<p class="application-notes">${item.notes}</p>` : ""}
        </div>
        <span class="status-badge ${statusClass(item.status)}">${item.status}</span>
      </div>
      <div class="application-actions">
        ${item.link ? `<a class="button-link button-secondary button-small" href="${item.link}" target="_blank">View official link</a>` : ""}
        <button type="button" class="button-secondary button-small edit-btn">Edit</button>
        <button type="button" class="button-danger button-small delete-btn">Delete</button>
      </div>
    `;

    li.querySelector(".edit-btn").addEventListener("click", () => startEdit(item.id));
    li.querySelector(".delete-btn").addEventListener("click", () => deleteItem(item.id));

    list.appendChild(li);
  });
}

function startEdit(id) {
  const item = scholarships.find((s) => s.id === id);
  if (!item) return;

  document.getElementById("scholarship-name").value = item.name;
  document.getElementById("country").value = item.country;
  document.getElementById("university").value = item.university;
  document.getElementById("programme").value = item.programme;
  document.getElementById("deadline").value = item.deadline;
  document.getElementById("funding").value = item.funding;
  document.getElementById("status").value = item.status;
  document.getElementById("application-link").value = item.link;
  document.getElementById("notes").value = item.notes;

  editingId = id;
  submitButton.textContent = "Update opportunity";
  form.scrollIntoView({ behavior: "smooth" });
}

function deleteItem(id) {
  const item = scholarships.find((s) => s.id === id);
  if (!item) return;

  const confirmDelete = confirm(`Delete "${item.name}"?`);
  if (!confirmDelete) return;

  scholarships = scholarships.filter((s) => s.id !== id);
  save();
  render();
}

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const newItem = {
    id: editingId || Date.now(),
    name: document.getElementById("scholarship-name").value.trim(),
    country: document.getElementById("country").value.trim(),
    university: document.getElementById("university").value.trim(),
    programme: document.getElementById("programme").value.trim(),
    deadline: document.getElementById("deadline").value,
    funding: document.getElementById("funding").value,
    status: document.getElementById("status").value,
    link: document.getElementById("application-link").value.trim(),
    notes: document.getElementById("notes").value.trim(),
    createdAt: editingId
      ? scholarships.find((s) => s.id === editingId).createdAt
      : Date.now(),
  };

  if (editingId) {
    scholarships = scholarships.map((s) => (s.id === editingId ? newItem : s));
    editingId = null;
    submitButton.textContent = "Add opportunity";
  } else {
    scholarships.push(newItem);
  }

  save();
  form.reset();
  render();
});

searchInput.addEventListener("input", render);
statusFilter.addEventListener("change", render);
sortSelect.addEventListener("change", render);

render();