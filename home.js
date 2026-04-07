function startSlideshow(id) {
  let index = 0;
  const slides = document.querySelectorAll(`#${id} .slide`);

  setInterval(() => {
    slides[index].classList.remove("active");
    index = (index + 1) % slides.length;
    slides[index].classList.add("active");
  }, 2500);
}

startSlideshow("events-slideshow");
startSlideshow("products-slideshow");
startSlideshow("discounts-slideshow");
