/* ================================================
   js/datepicker.js

   Handles date input validation:
   - Sets today as the minimum selectable date
     (so guests can't pick a past date)
   - When check-in changes, checkout minimum updates
     (so checkout can't be before check-in)
================================================ */

const checkinInput  = document.getElementById('checkin');
const checkoutInput = document.getElementById('checkout');

// Get today's date in YYYY-MM-DD format
// (this is the format HTML date inputs need)
const today = new Date().toISOString().split('T')[0];

// Set minimum dates
checkinInput.min  = today;
checkoutInput.min = today;

// When check-in date is changed...
checkinInput.addEventListener('change', () => {

  // Checkout must be on or after check-in
  checkoutInput.min = checkinInput.value;

  // If they already picked a checkout that's now
  // invalid, clear it so they have to repick
  if (checkoutInput.value && checkoutInput.value <= checkinInput.value) {
    checkoutInput.value = '';
  }
});
