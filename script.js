// Mobile navigation: show or hide the menu when the menu button is clicked.
const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".site-nav");

if (menuButton && navigation) {
  const setMenuOpen = (isOpen) => {
    navigation.classList.toggle("open", isOpen);
    menuButton.setAttribute("aria-expanded", String(isOpen));
    menuButton.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
    menuButton.textContent = isOpen ? "✕" : "☰";
  };

  menuButton.addEventListener("click", () => {
    setMenuOpen(menuButton.getAttribute("aria-expanded") !== "true");
  });

  navigation.addEventListener("click", (event) => {
    if (event.target instanceof Element && event.target.closest("a")) {
      setMenuOpen(false);
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && menuButton.getAttribute("aria-expanded") === "true") {
      setMenuOpen(false);
      menuButton.focus();
    }
  });
}

// Automatically display the current year in every page footer.
document.querySelectorAll(".current-year").forEach((yearElement) => {
  yearElement.textContent = new Date().getFullYear();
});

// Expand or collapse the extra description for each project.
document.querySelectorAll(".details-button").forEach((button) => {
  button.addEventListener("click", () => {
    const details = button.nextElementSibling;
    const isHidden = details.hasAttribute("hidden");

    if (isHidden) {
      details.removeAttribute("hidden");
      button.textContent = "Show less";
      button.setAttribute("aria-expanded", "true");
    } else {
      details.setAttribute("hidden", "");
      button.textContent = "Show more";
      button.setAttribute("aria-expanded", "false");
    }
  });
});

// Copy the email address on the Contact page.
const copyEmailButton = document.querySelector("#copy-email");
if (copyEmailButton) {
  copyEmailButton.addEventListener("click", async () => {
    const email = copyEmailButton.dataset.email;
    const message = document.querySelector("#copy-message");

    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(email);
      } else {
        const temporaryInput = document.createElement("textarea");
        temporaryInput.value = email;
        temporaryInput.setAttribute("readonly", "");
        temporaryInput.style.position = "fixed";
        temporaryInput.style.opacity = "0";
        document.body.appendChild(temporaryInput);
        temporaryInput.select();

        let copied;
        try {
          copied = document.execCommand("copy");
        } finally {
          temporaryInput.remove();
        }

        if (!copied) {
          throw new Error("The browser did not copy the email address.");
        }
      }
      message.textContent = "Email address copied.";
    } catch (error) {
      message.textContent = "Copy is not available in this browser. Please select the email address above.";
    }
  });
}
