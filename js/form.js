/* ================================================
   js/form.js

   Handles the booking form submission using EmailJS.

   DEPENDS ON:
   - config.js    (loads first, sets up CONFIG + emailjs)
   - toast.js     (loads before this, gives us showToast())

   FLOW:
   1. User fills form and clicks Submit
   2. We prevent default (no page reload)
   3. Button shows loading state
   4. We collect all form values
   5. Send to EmailJS → they email the resort owner
   6. Show success or error toast
   7. Reset button back to normal
================================================ */

const form      = document.getElementById('bookingForm');
const submitBtn = document.getElementById('submitBtn');


form.addEventListener('submit', async (e) => {

  // Stop the browser from reloading the page
  e.preventDefault();

  // --- Loading State ---
  // Disable button and show a spinner message
  submitBtn.textContent = 'Sending... ⏳';
  submitBtn.disabled    = true;


  // --- Collect Form Values ---
  // We build an object matching the variable names
  // in your EmailJS template (e.g. {{from_name}})
  const templateParams = {
    from_name:  document.getElementById('name').value,
    from_email: document.getElementById('email').value,
    phone:      document.getElementById('phone').value || 'Not provided',
    checkin:    document.getElementById('checkin').value,
    checkout:   document.getElementById('checkout').value,
    room_type:  document.getElementById('room').value,
    guests:     document.getElementById('guests').value,
    message:    document.getElementById('message').value || 'None',
  };


  // --- Send Email ---
  // async/await lets us "wait" for the email to send
  // try/catch handles success and errors cleanly
  try {

    await emailjs.send(
      CONFIG.emailjs.serviceId,    // from config.js
      CONFIG.emailjs.templateId,   // from config.js
      templateParams
    );

    // ✅ SUCCESS
    showToast(
      'success',
      '🎉 Booking Request Sent!',
      `Thank you ${templateParams.from_name}! We'll confirm your ${templateParams.room_type} booking via email within 24 hours.`
    );

    form.reset(); // clear all fields

  } catch (error) {

    // ❌ ERROR — log it for debugging
    console.error('EmailJS error:', error);

    showToast(
      'error',
      '❌ Something Went Wrong',
      'Please try again or call us directly at +91 78751 87264'
    );

  } finally {

    // This runs whether success OR error
    // Always restore the button so user can try again
    submitBtn.textContent = 'Send Booking Request ✉️';
    submitBtn.disabled    = false;
  }

});
