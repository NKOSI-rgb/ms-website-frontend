const slides = document.querySelectorAll(".slide");

const reveal = () => {
  slides.forEach(slide => {
    const top = slide.getBoundingClientRect().top;
    if (top < window.innerHeight - 100) {
      slide.classList.add("active");
    }
  });
};

window.addEventListener("scroll", reveal);
reveal();
