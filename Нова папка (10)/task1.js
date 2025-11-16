let blocks = document.querySelectorAll(".block");

blocks.forEach(block => {
    let btn = document.createElement("button");
    btn.innerText = "X";
    btn.classList.add("delete-btn");

    btn.onclick = function () {
        block.remove();
    };

    block.appendChild(btn);
});
