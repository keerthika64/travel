
const boxes = document.querySelectorAll(".onam");

boxes.forEach(box => {
  box.addEventListener("click", () => {
    box.classList.add("active"); // show top overlay

    setTimeout(() => {
      box.classList.remove("active"); // hide after 1 second
    }, 2000);
  });
});