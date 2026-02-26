/* ================================================
   js/config.js

   WHY THIS FILE EXISTS:
   All your "settings" live here in one place.
   When you get your EmailJS keys, you only need
   to edit THIS file — nothing else changes.

   This file loads FIRST (see index.html bottom)
   so all other JS files can use these variables.
================================================ */

// -----------------------------------------------
// EMAILJS CONFIGURATION
//
// HOW TO GET YOUR KEYS (5 minutes):
// 1. Go to https://emailjs.com → Sign up free
// 2. Email Services → Add Service → connect Gmail
//    → copy the Service ID
// 3. Email Templates → Create Template
//    Use these variable names in your template:
//    {{from_name}}, {{from_email}}, {{phone}},
//    {{checkin}}, {{checkout}}, {{room_type}},
//    {{guests}}, {{message}}
//    → copy the Template ID
// 4. Account → copy your Public Key
// 5. Paste all 3 below and save!
// -----------------------------------------------

const CONFIG = {
  emailjs: {
    publicKey:  'YOUR_PUBLIC_KEY',    // Account > Public Key
    serviceId:  'YOUR_SERVICE_ID',    // Email Services > Service ID
    templateId: 'YOUR_TEMPLATE_ID',  // Email Templates > Template ID
  }
};

// Initialize EmailJS as soon as this file loads
emailjs.init(CONFIG.emailjs.publicKey);
