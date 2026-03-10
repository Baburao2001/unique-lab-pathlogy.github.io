// ============================
// Unique Pathology Lab - JS
// ============================

document.addEventListener("DOMContentLoaded", () => {
  /* ------------------ ELEMENT LOOKUPS ------------------ */
  const navButtons = document.querySelectorAll(".nav-btn");
  const sections = document.querySelectorAll(".section");
  const mobileMenuToggle = document.querySelector(".mobile-menu-toggle");
  const navMenu = document.querySelector(".nav-menu");
  const backToTopButton = document.querySelector(".back-to-top");
  const scrollProgress = document.querySelector(".scroll-progress");

  const modalOverlay = document.getElementById("modal-overlay");
  const modalBody = document.getElementById("modal-body");
  const closeModal = document.querySelector(".close-modal");

  const infoPopup = document.getElementById("infoPopup");
  const infoPopupBody = document.getElementById("infoPopupBody");
  const infoPopupClose = document.querySelector(".info-popup-close");

  const header = document.querySelector(".header");

  let lastInputId = null; // stores which input was last used

  /* ------------------ UTIL ------------------ */
  const byId = (id) => document.getElementById(id);

  const smoothScrollToTop = () =>
    window.scrollTo({ top: 0, behavior: "smooth" });

  const setAriaExpanded = (el, on) => {
    if (el) el.setAttribute("aria-expanded", on ? "true" : "false");
  };




  
  /* ------------------ SECTIONS / NAV ------------------ */
  function showSection(sectionId) {
    const target = byId(sectionId);
    if (!target) {
      console.error(`Section with id "${sectionId}" not found`);
      return;
    }

    sections.forEach((s) => s.classList.remove("active"));
    target.classList.add("active");

    navButtons.forEach((btn) => {
      const isActive = btn.dataset.section === sectionId;
      btn.classList.toggle("active", isActive);
      btn.setAttribute("aria-current", isActive ? "page" : "false");
    });

    // Close mobile menu (if open)
    if (navMenu) navMenu.classList.remove("active");
    setAriaExpanded(mobileMenuToggle, false);

    // Scroll into view
    target.scrollIntoView({ behavior: "smooth", block: "start" });
  }
  window.showSection = showSection;

  // Nav button clicks
  navButtons.forEach((btn) =>
    btn.addEventListener("click", () => {
      const id = btn.dataset.section;
      if (id) showSection(id);
    })
  );

  // Mobile menu toggle
  mobileMenuToggle?.addEventListener("click", () => {
    navMenu?.classList.toggle("active");
    setAriaExpanded(mobileMenuToggle, navMenu?.classList.contains("active"));
  });

  // Close menu on outside click
  document.addEventListener("click", (e) => {
    if (!e.target.closest(".header") && navMenu?.classList.contains("active")) {
      navMenu.classList.remove("active");
      setAriaExpanded(mobileMenuToggle, false);
    }
  });

  // Close things with ESC
  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    if (modalOverlay?.classList.contains("active")) {
      modalOverlay.classList.remove("active");
      modalOverlay.setAttribute("aria-hidden", "true");
    }
    if (infoPopup?.classList.contains("active")) {
      infoPopup.classList.remove("active");
      infoPopup.setAttribute("aria-hidden", "true");
    }
    if (navMenu?.classList.contains("active")) {
      navMenu.classList.remove("active");
      setAriaExpanded(mobileMenuToggle, false);
    }
  });

  // Back-to-top show/hide
  window.addEventListener("scroll", () => {
    backToTopButton?.classList.toggle("visible", window.scrollY > 300);
  });
  backToTopButton?.addEventListener("click", smoothScrollToTop);

  // Scroll progress bar
  window.addEventListener("scroll", () => {
    if (!scrollProgress) return;
    const top = window.scrollY;
    const h =
      document.documentElement.scrollHeight -
      document.documentElement.clientHeight;
    const percent = h > 0 ? (top / h) * 100 : 0;
    scrollProgress.style.setProperty("--scroll-width", `${percent}%`);
  });

  // Header shadow on scroll
  window.addEventListener("scroll", () =>
    header?.classList.toggle("scrolled", window.scrollY > 100)
  );

  /* ------------------ SEARCH TAGS ------------------ */
  const testSearch = byId("testSearch");
  const testTags = document.querySelectorAll(".test-tag");

  testSearch?.addEventListener("input", () => {
    const q = testSearch.value.trim().toLowerCase();
    testTags.forEach((tag) => {
      const show = tag.textContent.toLowerCase().includes(q);
      tag.style.display = show ? "inline-block" : "none";
    });
  });

  testTags.forEach((tag) =>
    tag.addEventListener("click", () => {
      const id = tag.getAttribute("data-section");
      if (id) showSection(id);
    })
  );

  /* ------------------ TEST DETAILS ACCORDION ------------------ */
  window.toggleTestDetails = (testId) => {
    const details = byId(testId);
    if (!details) return;
    const icon =
      details.previousElementSibling?.querySelector(".toggle-icon") || null;

    const isOpen = details.classList.contains("active");

    // close all
    document.querySelectorAll(".test-details").forEach((d) => {
      d.classList.remove("active");
      const i = d.previousElementSibling?.querySelector(".toggle-icon");
      if (i) {
        i.classList.remove("fa-chevron-up");
        i.classList.add("fa-chevron-down");
      }
    });

    // open selected
    if (!isOpen) {
      details.classList.add("active");
      if (icon) {
        icon.classList.remove("fa-chevron-down");
        icon.classList.add("fa-chevron-up");
      }
    }
  };

  /* ------------------ COPY BUTTONS ------------------ */
  document.querySelectorAll(".copy-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.getAttribute("data-test");
      const content = document.querySelector(`#${id} .details-content`);
      if (!content) return;

      navigator.clipboard
        .writeText(content.innerText)
        .then(() => {
          const orig = btn.innerHTML;
          btn.innerHTML = '<i class="fas fa-check"></i> Copied!';
          btn.style.backgroundColor = "#34d399";
          setTimeout(() => {
            btn.innerHTML = orig;
            btn.style.backgroundColor = "";
          }, 2000);
        })
        .catch(() => alert("Failed to copy. Please try again."));
    });
  });

  /* ------------------ MODAL ------------------ */
  document.querySelectorAll(".about-card").forEach((card) =>
    card.addEventListener("click", () => {
      const title = card.querySelector("h3")?.textContent || "Details";
      const text =
        card.querySelector("p")?.textContent || "No description available.";
      if (!modalBody) return;
      modalBody.innerHTML = `<h3>${title}</h3><p>${text}</p>`;
      modalOverlay?.classList.add("active");
      modalOverlay?.setAttribute("aria-hidden", "false");
    })
  );

  closeModal?.addEventListener("click", () => {
    modalOverlay?.classList.remove("active");
    modalOverlay?.setAttribute("aria-hidden", "true");
  });

  modalOverlay?.addEventListener("click", (e) => {
    if (e.target === modalOverlay) {
      modalOverlay.classList.remove("active");
      modalOverlay.setAttribute("aria-hidden", "true");
    }
  });

  /* ------------------ INFO POPUP ------------------ */
  document.querySelectorAll(".feature-item").forEach((item) =>
    item.addEventListener("click", () => {
      const title = item.querySelector("h4")?.textContent || "Details";
      const description =
        item.querySelector("p")?.textContent || "No description available.";
      if (!infoPopupBody) return;
      infoPopupBody.innerHTML = `<h3>${title}</h3><p>${description}</p>`;
      infoPopup?.classList.add("active");
      infoPopup?.setAttribute("aria-hidden", "false");
    })
  );

  infoPopupClose?.addEventListener("click", () => {
    infoPopup?.classList.remove("active");
    infoPopup?.setAttribute("aria-hidden", "true");
  });

  infoPopup?.addEventListener("click", (e) => {
    if (e.target === infoPopup) {
      infoPopup.classList.remove("active");
      infoPopup.setAttribute("aria-hidden", "true");
    }
  });

  /* ------------------ CAMERA / GALLERY PREVIEW ------------------ */

  window.storeInputId = (event) => {
    lastInputId = event.target.id;   // "camera" or "gallery"
    console.log("Stored input:", lastInputId);
  }
  
  window.triggerCamera = () => {
    clearPreview();  // Clear old data
    byId("camera")?.click();
  };

  window.triggerGallery = () => {
    clearPreview();  // Clear old data
    byId("gallery")?.click();
  };

  // Function to clear earlier photo/file details
  function clearPreview() {
    const preview = byId("previewImage");
    const fileName = byId("fileName");
    const cameraInput = byId("camera");
    const galleryInput = byId("gallery");

    if (preview) {
      preview.src = "";
      preview.style.display = "none";
    }
    if (fileName) fileName.textContent = "";

    // Reset the file inputs (important to allow re-selecting the same file)
    if (cameraInput) cameraInput.value = "";
    if (galleryInput) galleryInput.value = "";
  }

  window.previewImage = (event) => {
    console.log("check0 == "+lastInputId);
    console.log("check1 == "+!lastInputId);
    console.log("check2 == "+(document.getElementById("gallery").value == '' || document.getElementById("camera").value == ''));
   
     if (!lastInputId && (document.getElementById("gallery").value == '' || document.getElementById("camera").value == '')) {
      alert("Please select/take a file first!");
      clearPreview();  // Clear old data
      return;
    }
    const fileInput = document.getElementById(lastInputId);
    const file = fileInput.files[0];
    const preview = byId("previewImage");
    const fileName = byId("fileName");

    if (!file) {
      if (preview) preview.style.display = "none";
      if (fileName) fileName.textContent = "";
      return;
    }

    if (fileName) fileName.textContent = `Selected File: ${file.name}`;

    if (file.type.startsWith("image/")) {
      const reader = new FileReader();
      reader.onload = (e) => {
        if (preview) {
          preview.src = e.target.result;
          preview.style.display = "block";
        }
      };
      reader.readAsDataURL(file);
    } else {
      if (preview) preview.style.display = "none";
      if (fileName) fileName.textContent += " (non-image file)";
    }
  
    if (document.getElementById("gallery").value == '' || document.getElementById("camera").value == '') {
      lastInputId = '';
      document.getElementById("gallery").value = '';
      document.getElementById("camera").value = '';
    }
  };

 
/* ------------------ LOCATION BUTTON ------------------ */
window.getLocation = function () {
  const locationInput = byId("location");
  if (!navigator.geolocation) {
    alert("Geolocation is not supported by your browser.");
    if (locationInput) locationInput.value = "Geolocation not supported";
    return;
  }

  navigator.geolocation.getCurrentPosition(
    (pos) => {
      const lat = pos.coords.latitude.toFixed(6);
      const lon = pos.coords.longitude.toFixed(6);
      const mapsUrl = `https://maps.google.com/?q=${lat},${lon}`;
      if (locationInput) locationInput.value = `${lat}, ${lon} (${mapsUrl})`;
    },
    (err) => {
      alert(`Error getting location: ${err.message}`);
      if (locationInput) locationInput.value = "Location not available";
    },
    { enableHighAccuracy: true, timeout: 12000, maximumAge: 0 }
  );
};


/* ------------------ WHATSAPP FORM ------------------ */
const whatsappForm = byId("whatsappForm");
whatsappForm?.addEventListener("submit", (e) => {
  e.preventDefault();

  // Inputs
  const patientName = byId("patientName")?.value.trim() || "";
  const phoneNumber = byId("phoneNumber")?.value.trim() || "";
  const age = byId("age")?.value.trim() || "";
  const address = byId("address")?.value.trim() || "";
  const location = byId("location")?.value.trim() || "Not specified";
  const optionalText = byId("optionalText")?.value.trim() || "No additional notes";

  const cameraFiles = byId("camera")?.files || [];
  const galleryFiles = byId("gallery")?.files || [];
  const allFiles = [...cameraFiles, ...galleryFiles];
  const fileNames =
    allFiles.length > 0 ? allFiles.map((f) => f.name).join(", ") : "No file attached";

  // Validation
  const errors = [];

  // Reset borders
  whatsappForm.querySelectorAll("[required]").forEach((field) => {
    field.style.borderColor = "";
  });

  // Patient name
  if (patientName.length < 3 || patientName.length > 50) {
    errors.push("Patient Name must be between 3 and 50 characters");
    byId("patientName").style.borderColor = "#e53e3e";
  }

  // Address
  if (address.length < 2 || address.length > 200) {
    errors.push("Address must be between 10 and 200 characters");
    byId("address").style.borderColor = "#e53e3e";
  }

// Function to validate age field
function validateAge() {
  const ageInput = document.getElementById("age");
  const age = ageInput.value.trim();
  let errors = [];

  // Check if empty
  if (age === "") {
    errors.push("Age is required");
    ageInput.style.borderColor = "#e53e3e"; // red border
  }
  // Check if valid number
  else if (isNaN(age) || parseInt(age) <= 0) {
    errors.push("Please enter a valid numeric age");
    ageInput.style.borderColor = "#e53e3e";
  } 
  // If valid
  else {
    ageInput.style.borderColor = "#38a169"; // green border
  }

  return errors;
}


  // Phone number validation
  const phoneRegex = /^(?:\+?91[-\s]?)?[6-9]\d{9}$/;
  const phoneClean = phoneNumber.replace(/\s+/g, "");
  if (!phoneRegex.test(phoneClean)) {
    errors.push("Enter a valid Indian phone number (e.g., +91 8999838704)");
    byId("phoneNumber").style.borderColor = "#e53e3e";
  }

  if (errors.length) {
    alert(`Please correct the following:\n- ${errors.join("\n- ")}`);
    return;
  }

  // Build WhatsApp Message
  const message = `🏥 *🏥Unique Pathology Lab Booking Request*

👤 *Patient Name:* ${patientName}
📞 *Phone:* ${phoneNumber}
🎂 *Age:* ${age}
📍 *Address:* ${address}
🌍 *Location:* ${location}
📝 *Note:* ${optionalText}
📸 *Files:* ${fileNames}

Please confirm the booking and share available slots.
Thank you!`;

  // Open WhatsApp
  const whatsappUrl = `https://wa.me/+917218686012?text=${encodeURIComponent(message)}`;
  window.open(whatsappUrl, "_blank");

  // Reset form
  whatsappForm.reset();
  const preview = byId("previewImage");
  const fileName = byId("fileName");
  if (preview) preview.style.display = "none";
  if (fileName) fileName.textContent = "";
});
  // Blur validation (visual)
  whatsappForm
    ?.querySelectorAll("input, textarea")
    .forEach((input) =>
      input.addEventListener("blur", () => {
        if (input.hasAttribute("required") && !input.value.trim()) {
          input.style.borderColor = "#e53e3e";
        } else {
          input.style.borderColor = "";
        }
      })
    );

  /* ------------------ LAZY IMAGES ------------------ */
  const lazyImgs = document.querySelectorAll("img[data-src]");
  const imgObserver = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const img = entry.target;
        img.src = img.dataset.src;
        img.removeAttribute("data-src");
        obs.unobserve(img);
      });
    },
    { threshold: 0.1 }
  );
  lazyImgs.forEach((img) => imgObserver.observe(img));

  // Hide images with no src (prevents broken icons)
  document.querySelectorAll("img").forEach((img) => {
    if (!img.dataset.src && !img.getAttribute("src")) {
      img.style.display = "none";
    }
  });

  // Fade-in cards
  const fadeObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.style.opacity = "1";
          entry.target.style.transform = "translateY(0)";
        }
      });
    },
    { threshold: 0.1, rootMargin: "0px 0px -50px 0px" }
  );

  document
    .querySelectorAll(
      ".feature-card, .pathology-card, .blood-test-card, .other-test-card, .about-card, .capability"
    )
    .forEach((card) => {
      card.style.opacity = "0";
      card.style.transform = "translateY(20px)";
      card.style.transition = "opacity 0.6s ease, transform 0.6s ease";
      fadeObserver.observe(card);
    });

  // Smooth anchors
  document.querySelectorAll('a[href^="#"]').forEach((a) =>
    a.addEventListener("click", (e) => {
      e.preventDefault();
      const id = a.getAttribute("href")?.slice(1);
      if (id) showSection(id);
    })
  );

  // Page fade-in
  document.body.style.opacity = "0";
  requestAnimationFrame(() => {
    document.body.style.transition = "opacity 0.45s ease";
    document.body.style.opacity = "1";
  });

  // Image load error -> hide
  window.addEventListener(
    "error",
    (e) => {
      const t = e.target;
      if (t && t.tagName === "IMG") t.style.display = "none";
    },
    true
  );

  /* ------------------ INIT ------------------ */
  // Fallback: if no section has .active, default to #home
  if (!document.querySelector(".section.active")) showSection("home");
});

/* ------------------ PWA (safe on http/https only) ------------------ */
if (
  "serviceWorker" in navigator &&
  (location.protocol === "http:" || location.protocol === "https:")
) {
  window.addEventListener("load", () => {
    navigator.serviceWorker
      .register("/sw.js")
      .then((reg) => console.log("Service Worker registered", reg))
      .catch((err) => console.error("Service Worker registration failed", err));
  });
}
