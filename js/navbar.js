/* ================================================
   js/navbar.js

   Handles two things:
   1. Adds .scrolled class to navbar when user scrolls
      (CSS changes the look when this class is present)
   2. Opens/closes the mobile hamburger menu
================================================ */

// Grab elements from the HTML by their id/class
const navbar    = document.getElementById('navbar');
const hamburger = document.getElementById('hamburger');
const navLinks  = document.getElementById('navLinks');


// -----------------------------------------------
// 1. NAVBAR SCROLL STATE
//
// window.addEventListener('scroll') fires every
// time the user scrolls. We check how far they've
// scrolled with window.scrollY (in pixels).
//
// classList.toggle(class, condition) adds the class
// if condition is true, removes it if false.
// -----------------------------------------------
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 60);
});


// -----------------------------------------------
// 2. HAMBURGER MENU (mobile only)
//
// When hamburger is clicked:
// - Toggle .open on hamburger (CSS animates it to X)
// - Toggle .open on navLinks (CSS shows the menu)
// -----------------------------------------------
hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  navLinks.classList.toggle('open');
});

// Close the menu when any nav link is clicked
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('open');
    navLinks.classList.remove('open');
  });
});
