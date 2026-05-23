const navLinks =document.querySelectorAll(".nav-menu .nav-link");
const menuOpenButtton =document.querySelector("#menu-open-button");
const menuCloseButtton = document.querySelector("#menu-close-button");

menuOpenButtton.addEventListener("click",()=>{
    //toggle mobile menu visibility
    document.body.classList.toggle("show-mobile-menu");
});

//Close menu when the close is clicked
menuCloseButtton.addEventListener("click",()=> menuOpenButtton.click
());

//close menu when the nav-link is clicked
navLinks.forEach(link=> {
  link.addEventListener("click", () => menuOpenButtton.click());
})

//Initialize Swiper
const swiper = new Swiper('.slider-wrapper', {
  loop: false,
  grabCursor:true,
  spaceBetween: 25,

  // If we need pagination
  pagination: {
    el: '.swiper-pagination',
    clickable: true,
    dynamicBullets: true,

  },

  // Navigation arrows
  navigation: {
    nextEl: '.swiper-button-next',
    prevEl: '.swiper-button-prev',
  },

  //Responsive breakpoints
  breakpoints: {
    0: {
        slidesPerView: 1
    },
    768: {
        slidesPerView:2
    },
     1024: {
        slidesPerView:3
    }
  }

});