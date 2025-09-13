const menuIcon = document.querySelector("menu-icon");
const menuItems = document.getElementById("menuItems");

  menuIcon.addEventListener("click", () => {
  menuItems.classList.toggle("active");
});
