/* ================================================
   js/toast.js

   A reusable "toast" notification that slides in
   from the bottom-right corner.

   Much nicer than the browser's default alert()!

   HOW TO USE from other JS files:
   showToast('success', '🎉 Title', 'Your message here')
   showToast('error',   '❌ Title', 'Error message here')
================================================ */

function showToast(type, title, message) {

  // Remove any existing toast so they don't stack up
  document.querySelector('.toast')?.remove();

  // Create the toast element
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;

  // Build the inner HTML
  toast.innerHTML = `
    <div class="toast-icon">${type === 'success' ? '✅' : '❌'}</div>
    <div>
      <div class="toast-title">${title}</div>
      <div class="toast-msg">${message}</div>
    </div>
    <button class="toast-close" onclick="this.closest('.toast').remove()">✕</button>
  `;

  // Add to the page
  document.body.appendChild(toast);

  // Auto-remove after 6 seconds
  setTimeout(() => {
    toast?.remove();
  }, 6000);
}
