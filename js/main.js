(() => {
  let services = [
    {
      id: 1,
      name: "Downtown Street Art Walking Tour",
      price: 20,
      image:
        "https://images.unsplash.com/photo-1557092153-584aefe2c47a?q=80&w=1266&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      description:
        "Explore the vibrant murals and graffiti art in the city center.",
    },
    {
      id: 2,
      name: "Graffiti Workshop Experience",
      price: 35,
      image:
        "https://plus.unsplash.com/premium_photo-1693181640721-33d8e1e0ca92?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      description:
        "Learn graffiti techniques from professional street artists.",
    },
    {
      id: 3,
      name: "Night Urban Art Bike Tour",
      price: 45,
      image:
        "https://images.unsplash.com/photo-1728195460578-33c56d6b91a2?q=80&w=880&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      description:
        "Discover the city’s street art illuminated under the stars.",
    },
  ];
  let reservations = [];
  let artists = [];

  const adminUser = { username: "admin", password: "streetart123" };
  const artistUsers = [
    { username: "artist1", password: "paint123", name: "First Artist" },
    { username: "artist2", password: "colorful123", name: "Colorful Painter" },
  ];

  let adminLoggedIn = false;
  let artistLoggedIn = false;
  let currentArtistUsername = "";

  const landingSection = document.getElementById("landing-artist-login");
  const mainContent = document.getElementById("main-site-content");

  const navHome = document.getElementById("nav-home");
  const navReserve = document.getElementById("nav-reserve");
  const navArtists = document.getElementById("nav-artists");
  const navAdmin = document.getElementById("nav-admin");
  const navArtistDashboard = document.getElementById("nav-artist-dashboard");
  const navLogout = document.getElementById("nav-logout");

  const homePage = document.getElementById("home-page");
  const reservePage = document.getElementById("reservation-page");
  const artistGalleryPage = document.getElementById("artist-gallery-page");
  const artistDashboardPage = document.getElementById("artist-dashboard");
  const adminLoginPage = document.getElementById("admin-login-page");
  const adminDashboardPage = document.getElementById("admin-dashboard");

  function init() {
    showSection("landing");
    renderServices();
    setMinDateForReservation();
    setupNavbarEvents();
  }

  function showSection(section) {
    homePage.classList.add("hidden");

    reservePage.classList.add("hidden");
    artistGalleryPage.classList.add("hidden");
    artistDashboardPage.classList.add("hidden");
    adminLoginPage.classList.add("hidden");
    adminDashboardPage.classList.add("hidden");

    navArtistDashboard.style.display = "none";
    navLogout.style.display = "none";

    if (section === "landing") {
      landingSection.classList.remove("hidden");
      mainContent.classList.add("hidden");

      navHome.classList.remove("active");
      navReserve.classList.remove("active");
      navArtists.classList.remove("active");
      navAdmin.classList.remove("active");
      return;
    }

    landingSection.classList.add("hidden");
    mainContent.classList.remove("hidden");

    if (adminLoggedIn || artistLoggedIn) {
      navLogout.style.display = "block";
    }

    switch (section) {
      case "home":
        homePage.classList.remove("hidden");
        setActiveNav("nav-home");
        break;
      case "reserve":
        reservePage.classList.remove("hidden");
        setActiveNav("nav-reserve");
        break;
      case "artists":
        artistGalleryPage.classList.remove("hidden");
        renderArtistGallery();
        setActiveNav("nav-artists");
        break;
      case "admin-login":
        adminLoginPage.classList.remove("hidden");
        setActiveNav("nav-admin");
        break;
      case "admin-dashboard":
        adminDashboardPage.classList.remove("hidden");
        setActiveNav("nav-admin");
        renderAdminTables();
        break;
      case "artist-dashboard":
        artistDashboardPage.classList.remove("hidden");
        setActiveNav("");
        navArtistDashboard.style.display = "block";
        break;
    }
  }

  function setActiveNav(id) {
    [navHome, navReserve, navArtists, navAdmin].forEach((link) => {
      if (link.id === id) link.classList.add("active");
      else link.classList.remove("active");
    });
  }

  function setupNavbarEvents() {
    navHome.addEventListener("click", (e) => {
      e.preventDefault();
      showSection("home");
    });
    navReserve.addEventListener("click", (e) => {
      e.preventDefault();
      showSection("reserve");
    });
    navArtists.addEventListener("click", (e) => {
      e.preventDefault();
      showSection("artists");
    });
    navAdmin.addEventListener("click", (e) => {
      e.preventDefault();
      showSection("admin-login");
    });
    navArtistDashboard.addEventListener("click", (e) => {
      e.preventDefault();
      showSection("artist-dashboard");
    });
    navLogout.addEventListener("click", (e) => {
      e.preventDefault();
      logout();
    });
  }

  function logout() {
    adminLoggedIn = false;
    artistLoggedIn = false;
    currentArtistUsername = "";
    navArtistDashboard.style.display = "none";
    navLogout.style.display = "none";
    showSection("landing");
  }

  function renderServices() {
    const carouselIndicators = document.getElementById("carousel-indicators");
    const carouselInner = document.getElementById("carousel-inner");
    const servicesList = document.getElementById("services-list");
    const serviceSelect = document.getElementById("serviceSelect");

    carouselIndicators.innerHTML = "";
    carouselInner.innerHTML = "";
    servicesList.innerHTML = "";
    serviceSelect.innerHTML = `<option value="">Choose a tour...</option>`;

    services.forEach((service, index) => {
      const indicator = document.createElement("button");
      indicator.type = "button";
      indicator.setAttribute("data-bs-target", "#carouselExampleIndicators");
      indicator.setAttribute("data-bs-slide-to", index);
      indicator.setAttribute("aria-label", service.name);
      if (index === 0) {
        indicator.classList.add("active");
        indicator.setAttribute("aria-current", "true");
      }
      carouselIndicators.appendChild(indicator);

      const carouselItem = document.createElement("div");
      carouselItem.className = `carousel-item${index === 0 ? " active" : ""}`;
      carouselItem.innerHTML = `
        <img src="${service.image}" class="d-block w-100 rounded" alt="${service.name}" style="max-height: 400px; object-fit: cover;" />
        <div class="carousel-caption d-none d-md-block">
          <h5>${service.name}</h5>
          <p>${service.description}</p>
        </div>
      `;
      carouselInner.appendChild(carouselItem);

      const col = document.createElement("div");
      col.className = "col-md-4";
      col.innerHTML = `
        <div class="service-card" tabindex="0" role="button" aria-pressed="false">
          <img src="${service.image}" alt="${service.name}" />
          <h5 class="mt-3">${service.name}</h5>
          <p>${service.description}</p>
          <p><strong>Price: $${service.price}</strong></p>
        </div>
      `;
      servicesList.appendChild(col);

      const option = document.createElement("option");
      option.value = service.id;
      option.textContent = `${service.name} - $${service.price}`;
      serviceSelect.appendChild(option);
    });
  }

  function setMinDateForReservation() {
    const dateInput = document.getElementById("reservationDate");
    const today = new Date().toISOString().split("T")[0];
    dateInput.min = today;
  }

  const reservationForm = document.getElementById("reservation-form");
  reservationForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const guestName = document.getElementById("guestName").value.trim();
    const guestEmail = document.getElementById("guestEmail").value.trim();
    const serviceId = document.getElementById("serviceSelect").value;
    const reservationDate = document.getElementById("reservationDate").value;

    if (!guestName || !guestEmail || !serviceId || !reservationDate) {
      alert("Please fill all reservation fields.");
      return;
    }

    if (!guestEmail || !guestEmail.includes("@") || !guestEmail.includes(".")) {
      alert("Email-i duhet të ketë '@' dhe '.'");
      return;
    }

    if (
      guestEmail.startsWith("@") ||
      guestEmail.endsWith("@") ||
      guestEmail.endsWith(".")
    ) {
      alert("Email-i nuk mund të fillojë apo mbarojë me simbole të çuditshme.");
      return;
    }

    let at = guestEmail.indexOf("@");
    let dot = guestEmail.lastIndexOf(".");
    if (dot < at + 2) {
      alert("Pika duhet të jetë pas '@' dhe me pak hapësirë.");
      return;
    }

    await new Promise((resolve) => setTimeout(resolve, 200));

    const serviceName = services.find((s) => s.id == serviceId).name;
    reservations.push({
      id: Date.now(),
      guestName,
      guestEmail,
      serviceId,
      serviceName,
      reservationDate,
    });

    reservationForm.reset();
    document.getElementById("reservation-message").textContent =
      "Reservation successful! See you on the tour!";
  });

  function renderArtistGallery() {
    const artistList = document.getElementById("artist-list");
    artistList.innerHTML = "";
    if (artists.length === 0) {
      artistList.innerHTML = `<p class="text-center">No artist profiles available yet.</p>`;
      return;
    }
    artists.forEach((artist) => {
      const col = document.createElement("div");
      col.className = "col-md-4";
      col.innerHTML = `
        <div class="artist-card" tabindex="0">
          <img src="${artist.image}" alt="${artist.name} Artwork" />
          <h5 class="mt-3">${artist.name}</h5>
          <p>${artist.bio}</p>
        </div>
      `;
      artistList.appendChild(col);
    });
  }

  const landingLoginForm = document.getElementById("landing-artist-login-form");
  const loginErrorDiv = document.getElementById("landing-login-error");
  const continueGuestBtn = document.getElementById("continue-guest-btn");

  landingLoginForm.addEventListener("submit", (e) => {
    e.preventDefault();
    loginErrorDiv.textContent = "";

    const username = document
      .getElementById("landingArtistUsername")
      .value.trim();
    const password = document
      .getElementById("landingArtistPassword")
      .value.trim();

    const user = artistUsers.find(
      (u) => u.username === username && u.password === password
    );

    if (user) {
      artistLoggedIn = true;
      currentArtistUsername = username;
      navArtistDashboard.style.display = "block";
      navLogout.style.display = "block";
      showSection("artist-dashboard");

      const artistProfile = artists.find((a) => a.username === username);
      if (artistProfile) {
        document.getElementById("artistName").value = artistProfile.name;
        document.getElementById("artistBio").value = artistProfile.bio;
        document.getElementById("artistImage").value = artistProfile.image;
      } else {
        document.getElementById("add-artist-form").reset();
      }
    } else {
      loginErrorDiv.textContent = "Invalid username or password.";
    }
  });

  continueGuestBtn.addEventListener("click", () => {
    artistLoggedIn = false;
    currentArtistUsername = "";
    showSection("home");
  });

  const addArtistForm = document.getElementById("add-artist-form");
  const artistMessage = document.getElementById("artist-message");

  addArtistForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    artistMessage.textContent = "";

    const name = document.getElementById("artistName").value.trim();
    const bio = document.getElementById("artistBio").value.trim();
    const image = document.getElementById("artistImage").value.trim();

    if (!name || !bio || !image) {
      artistMessage.textContent = "Please fill all artist profile fields.";
      return;
    }

    const existingIndex = artists.findIndex(
      (a) => a.username === currentArtistUsername
    );
    if (existingIndex > -1) {
      artists[existingIndex] = {
        username: currentArtistUsername,
        name,
        bio,
        image,
      };
    } else {
      artists.push({ username: currentArtistUsername, name, bio, image });
    }

    artistMessage.textContent = "Profile saved successfully!";
  });

  const adminLoginForm = document.getElementById("admin-login-form");
  const adminLoginError = document.getElementById("login-error");

  adminLoginForm.addEventListener("submit", (e) => {
    e.preventDefault();
    adminLoginError.textContent = "";

    const username = document.getElementById("adminUsername").value.trim();
    const password = document.getElementById("adminPassword").value.trim();

    if (username === adminUser.username && password === adminUser.password) {
      adminLoggedIn = true;
      showSection("admin-dashboard");
    } else {
      adminLoginError.textContent = "Invalid admin credentials.";
    }
  });

  const addServiceForm = document.getElementById("add-service-form");

  addServiceForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const name = document.getElementById("serviceName").value.trim();
    const price = parseFloat(document.getElementById("servicePrice").value);
    const image = document.getElementById("serviceImage").value.trim();
    const description = document
      .getElementById("serviceDescription")
      .value.trim();

    if (!name || !price || price <= 0 || !image || !description) {
      alert("Please fill all fields correctly.");
      return;
    }

    const newId = services.length ? services[services.length - 1].id + 1 : 1;
    services.push({ id: newId, name, price, image, description });

    addServiceForm.reset();
    renderServices();
    renderAdminTables();
    alert("Tour service added!");
  });

  function renderAdminTables() {
    const servicesTableBody = document.getElementById("services-table-body");
    const reservationsTableBody = document.getElementById(
      "reservations-table-body"
    );

    servicesTableBody.innerHTML = "";
    reservationsTableBody.innerHTML = "";

    services.forEach((service) => {
      const tr = document.createElement("tr");
      tr.innerHTML = `
        <td>${service.name}</td>
        <td>$${service.price}</td>
        <td>${service.description}</td>
        <td><img src="${service.image}" alt="${service.name}" style="height:50px; border-radius:6px;" /></td>
        <td><button class="btn btn-sm btn-danger btn-delete-service" data-id="${service.id}">Delete</button></td>
      `;
      servicesTableBody.appendChild(tr);
    });

    document.querySelectorAll(".btn-delete-service").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = parseInt(btn.getAttribute("data-id"));
        services = services.filter((s) => s.id !== id);
        renderServices();
        renderAdminTables();
      });
    });

    if (reservations.length === 0) {
      const tr = document.createElement("tr");
      tr.innerHTML = `<td colspan="4" class="text-center text-muted">No reservations yet.</td>`;
      reservationsTableBody.appendChild(tr);
    } else {
      reservations.forEach((r) => {
        const tr = document.createElement("tr");
        tr.innerHTML = `
          <td>${r.guestName}</td>
          <td>${r.guestEmail}</td>
          <td>${r.serviceName}</td>
          <td>${r.reservationDate}</td>
        `;
        reservationsTableBody.appendChild(tr);
      });
    }
  }

  init();
})();
