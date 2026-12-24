(function () {
  var toggle = document.querySelector("[data-nav-toggle]");
  var nav = document.querySelector("[data-nav]");
  var form = document.getElementById("quote-form");
  var errorEl = document.getElementById("form-error");
  var statusEl = document.getElementById("form-status");
  var officeEmail = "office@builttogetherllc.com";

  function setNav(open) {
    if (!toggle || !nav) return;
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
    nav.classList.toggle("is-open", open);
  }

  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      setNav(toggle.getAttribute("aria-expanded") !== "true");
    });

    nav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        setNav(false);
      });
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") setNav(false);
    });
  }

  function valueOf(id) {
    var field = document.getElementById(id);
    return field ? field.value.trim() : "";
  }

  function showError(message) {
    errorEl.hidden = false;
    errorEl.textContent = message;
    statusEl.hidden = true;
  }

  if (!form) return;

  form.addEventListener("submit", function (event) {
    event.preventDefault();

    var name = valueOf("name");
    var email = valueOf("email");
    var organization = valueOf("organization");
    var itemType = valueOf("item-type");
    var quantity = valueOf("quantity");
    var deadline = valueOf("deadline");
    var message = valueOf("message");

    if (!name || !email || !itemType || !quantity || !deadline || !message) {
      showError("Please fill in name, email, item type, quantity, deadline, and message.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      showError("Please enter a valid email address.");
      return;
    }

    if (!/^[1-9][0-9]*$/.test(quantity)) {
      showError("Quantity must be a whole number of 1 or more.");
      return;
    }

    errorEl.hidden = true;

    var subject = "Quote request from " + name;
    var body = [
      "Name: " + name,
      "Email: " + email,
      "Organization: " + (organization || "Not provided"),
      "Item type: " + itemType,
      "Quantity: " + quantity,
      "Deadline: " + deadline,
      "",
      "Message:",
      message
    ].join("\n");

    var mailto = "mailto:" + officeEmail +
      "?subject=" + encodeURIComponent(subject) +
      "&body=" + encodeURIComponent(body);

    statusEl.hidden = false;
    statusEl.textContent = "Your email app should open with this quote request. If it does not, email " + officeEmail + ".";
    window.location.href = mailto;
  });
})();
