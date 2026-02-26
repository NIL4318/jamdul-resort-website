/* ================================================
   js/animations.js

   Makes elements animate in as the user scrolls.

   HOW IT WORKS:
   - CSS (animations.css) makes .reveal elements invisible
   - IntersectionObserver watches when they enter the screen
   - When visible, we add the .visible class
   - CSS transition plays automatically — smooth fade up!

   IntersectionObserver is better than scroll events
   because it's performant and doesn't fire 60x/sec.
================================================ */

// Create an observer with options
const revealObserver = new IntersectionObserver(

  // This callback runs every time a watched element
  // enters or exits the viewport
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        // Element is now visible — add the class
        entry.target.classList.add('visible');

        // Stop watching once it's animated in
        // (so it doesn't re-animate if user scrolls back)
        revealObserver.unobserve(entry.target);
      }
    });
  },

  // Options:
  {
    threshold: 0.12  // trigger when 12% of element is visible
  }
);

// Tell the observer to watch ALL elements that have
// either .reveal or .reveal-stagger class
document.querySelectorAll('.reveal, .reveal-stagger').forEach(el => {
  revealObserver.observe(el);
});
