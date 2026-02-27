 const boxes = document.querySelectorAll(".effect");

  boxes.forEach(box => {
    box.addEventListener("click", () => {

      box.classList.add("active");

      setTimeout(() => {
        box.classList.remove("active");
      }, 1500);

    });
  });

const boxess = document.querySelectorAll(".onam");

boxess.forEach(box => {
  box.addEventListener("click", () => {
    box.classList.add("active"); 

    setTimeout(() => {
      box.classList.remove("active");
    }, 1500);
  });
});