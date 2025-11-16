let burger = document.getElementById("burger");
let mobileMenu = document.getElementById("menuMobile");

burger.onclick = function () {
    mobileMenu.style.display =
        mobileMenu.style.display === "flex" ? "none" : "flex";
};

document.addEventListener("click", function(e) {
    if (e.target !== burger && !mobileMenu.contains(e.target)) {
        mobileMenu.style.display = "none";
    }
});
