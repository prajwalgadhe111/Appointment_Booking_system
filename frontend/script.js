let currentUser = null;
const API = "http://localhost:3000";

// ==========================
// SHOW / HIDE PASSWORD
// ==========================
function togglePassword(inputId, btn) {
  const input = document.getElementById(inputId);
  if (!input) return;

  if (input.type === "password") {
    input.type = "text";
    btn.innerText = "🙈";
  } else {
    input.type = "password";
    btn.innerText = "👁️";
  }
}

// ==========================
// MODALS
// ==========================
function openRegister() {
  document.getElementById("registerModal").style.display = "flex";
  document.getElementById("loginModal").style.display = "none";
  clearMsgs();
}

function closeRegister() {
  document.getElementById("registerModal").style.display = "none";
  clearMsgs();
}

function openLogin() {
  document.getElementById("loginModal").style.display = "flex";
  document.getElementById("registerModal").style.display = "none";
  clearMsgs();
}

function closeLogin() {
  document.getElementById("loginModal").style.display = "none";
  clearMsgs();
}

function switchToLogin() {
  closeRegister();
  openLogin();
}

function switchToRegister() {
  closeLogin();
  openRegister();
}

function clearMsgs() {
  document.getElementById("registerMsg").innerText = "";
  document.getElementById("loginMsg").innerText = "";
  document.getElementById("msg").innerText = "";
}

// ==========================
// ON LOAD → REGISTER OPEN
// ==========================
window.onload = () => {
  openRegister();
  updateHeader();
};

// ==========================
// HEADER STATUS
// ==========================
function updateHeader() {
  const badge = document.getElementById("statusBadge");
  const userText = document.getElementById("loggedUserText");
  const dashboard = document.getElementById("dashboard");

  if (!currentUser) {
    badge.innerText = "Not Logged In";
    badge.style.background = "#ffeaea";
    badge.style.color = "#b30000";

    userText.innerText = "Please Register / Login";
    dashboard.style.display = "none";
  } else {
    badge.innerText = "Logged In ✅";
    badge.style.background = "#eaffef";
    badge.style.color = "#0c7a2a";

    // ✅ login email ने होतोय म्हणून email show कर
    userText.innerText = `User: ${currentUser.email} | Role: ${currentUser.role}`;
    dashboard.style.display = "grid";
  }
}

// ==========================
// REGISTER
// ==========================
function register() {
  const username = document.getElementById("regUsername").value.trim();
  const email = document.getElementById("regEmail").value.trim();
  const password = document.getElementById("regPassword").value.trim();

  if (!username || !email || !password) {
    document.getElementById("registerMsg").innerText = "Fill all fields ❌";
    return;
  }

  if (!email.includes("@") || !email.includes(".")) {
    document.getElementById("registerMsg").innerText = "Enter valid email ❌";
    return;
  }

  fetch(`${API}/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username, email, password }),
  })
    .then((res) => res.json())
    .then((data) => {
      if (data.success) {
        document.getElementById("regUsername").value = "";
        document.getElementById("regEmail").value = "";
        document.getElementById("regPassword").value = "";

        // ✅ register success नंतर direct login ला जाऊ नये
        document.getElementById("registerMsg").innerText =
          "Register Successful ✅ Now click Login button";
      } else {
        document.getElementById("registerMsg").innerText = data.message;
      }
    })
    .catch(() => {
      document.getElementById("registerMsg").innerText = "Server error ❌";
    });
}

// ==========================
// LOGIN (EMAIL + PASSWORD)
// ==========================
function login() {
  // ⚠️ तुझ्या HTML मध्ये input id "username" आहे
  // पण तो actually EMAIL field आहे म्हणून इथे email घेतोय
  const email = document.getElementById("username").value.trim();
  const password = document.getElementById("password").value.trim();

  if (!email || !password) {
    document.getElementById("loginMsg").innerText =
      "Email and Password required ❌";
    return;
  }

  fetch(`${API}/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
  })
    .then((res) => res.json())
    .then((data) => {
      document.getElementById("loginMsg").innerText = data.message;

      if (data.success) {
        currentUser = data.user;

        // clear fields
        document.getElementById("username").value = "";
        document.getElementById("password").value = "";

        closeLogin();
        updateHeader();
        loadAppointments();
      }
    })
    .catch(() => {
      document.getElementById("loginMsg").innerText = "Server error ❌";
    });
}

// ==========================
// LOGOUT
// ==========================
function logout() {
  currentUser = null;

  document.getElementById("appointments").innerHTML = "";
  document.getElementById("msg").innerText = "Logged out ✅";

  updateHeader();

  setTimeout(() => {
    openLogin();
  }, 400);
}

// ==========================
// BOOK APPOINTMENT
// ==========================
function bookAppointment() {
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const date = document.getElementById("date").value;

  if (!currentUser) {
    document.getElementById("msg").innerText = "Login required ❌";
    return;
  }

  if (!name || !email || !date) {
    document.getElementById("msg").innerText = "Fill all fields ❌";
    return;
  }

  fetch(`${API}/appointment`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      userId: currentUser.id,
      name,
      email,
      date,
    }),
  })
    .then((res) => res.json())
    .then((data) => {
      document.getElementById("msg").innerText = data.message;

      if (data.success) {
        document.getElementById("name").value = "";
        document.getElementById("email").value = "";
        document.getElementById("date").value = "";

        loadAppointments();
      }
    })
    .catch(() => {
      document.getElementById("msg").innerText = "Server error ❌";
    });
}

// ==========================
// LOAD APPOINTMENTS
// ==========================
function loadAppointments() {
  if (!currentUser) return;

  fetch(`${API}/appointments?userId=${currentUser.id}&role=${currentUser.role}`)
    .then((res) => res.json())
    .then((data) => {
      const ul = document.getElementById("appointments");
      ul.innerHTML = "";

      if (!data || data.length === 0) {
        ul.innerHTML = `<li>No appointments found.</li>`;
        return;
      }

      data.forEach((a) => {
        const li = document.createElement("li");

        const onlyDate = a.date ? a.date.split("T")[0] : "";

        li.innerHTML = `
          <b>${a.name}</b><br/>
          ${a.email}<br/>
          <span style="opacity:.75">Date: ${onlyDate}</span>
        `;

        ul.appendChild(li);
      });
    })
    .catch(() => {
      document.getElementById("appointments").innerHTML =
        `<li>Server error ❌</li>`;
    });
}