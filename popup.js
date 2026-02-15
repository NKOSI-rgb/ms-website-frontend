const popupPanel = document.getElementById("popupPanel");
const popupBody = document.getElementById("popupBody");

function openPopup(title, content) {
  popupBody.innerHTML = `
    <h2>${title}</h2>
    <p>${content}</p>
  `;
  popupPanel.classList.add("active");
}

function closePopup() {
  popupPanel.classList.remove("active");
}

document.querySelectorAll("nav a").forEach(link => {
  link.addEventListener("click", e => {
    const text = link.textContent.trim();

    if (text !== "Home" && !link.classList.contains("btn-contact")) {
      e.preventDefault();
      openPopup(
        text,
        "This section content slides in smoothly from the bottom."
      );
    }
  });
});
