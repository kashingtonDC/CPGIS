/* Turns a list of parts into an interactive ring of circles.
   In markdown, wrap the parts in <div class="ring" markdown> and give each part
   <div class="ring-part" data-icon="(emoji)" markdown> with a #### heading.
   Without JavaScript, the parts simply show as a normal list. */
document.querySelectorAll(".ring").forEach(function (ring, r) {
  var parts = Array.from(ring.querySelectorAll(".ring-part"));
  var center = document.createElement("div");
  center.className = "ring-center";
  center.innerHTML = "<div class='ring-start'><strong>" + (ring.dataset.title || "") +
    "</strong><span>Hover over or tap a circle</span></div>";

  function show(i) {
    ring.classList.add("has-active");
    center.style.setProperty("--ring-color", "var(--ring-" + (i % 5) + ")");
    parts.forEach(function (part, j) {
      part.classList.toggle("active", i === j);
      buttons[j].setAttribute("aria-expanded", i === j);
    });
  }

  var buttons = parts.map(function (part, i) {
    var button = document.createElement("button");
    var angle = (i / parts.length) * 2 * Math.PI - Math.PI / 2;
    part.id = part.id || "ring-" + r + "-" + i;
    button.type = "button";
    button.className = "ring-circle";
    button.setAttribute("aria-expanded", "false");
    button.setAttribute("aria-controls", part.id);
    button.style.setProperty("--x", Math.cos(angle).toFixed(4));
    button.style.setProperty("--y", Math.sin(angle).toFixed(4));
    button.style.setProperty("--ring-color", "var(--ring-" + (i % 5) + ")");
    var icon = document.createElement("span");
    icon.className = "ring-icon";
    icon.setAttribute("aria-hidden", "true");
    icon.textContent = part.dataset.icon || "";
    var label = document.createElement("span");
    label.textContent = part.querySelector("h4").firstChild.textContent.trim();
    button.append(icon, label);
    button.addEventListener("click", function () { show(i); });
    button.addEventListener("focus", function () { show(i); });
    button.addEventListener("pointerenter", function (e) {
      if (e.pointerType === "mouse") show(i);
    });
    return button;
  });

  buttons.forEach(function (b) { ring.appendChild(b); });
  parts.forEach(function (p) { center.appendChild(p); });
  ring.appendChild(center);
  ring.classList.add("ready");
});
