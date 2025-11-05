// Firebase Sec

document.addEventListener("DOMContentLoaded", function() {
  var firebaseConfig = {
    apiKey: "AIzaSyC7PuB78CYPuPESKVZ19JqebJk8ThFarUQ",
    authDomain: "contact-form-33364.firebaseapp.com",
    databaseURL: "https://contact-form-33364-default-rtdb.firebaseio.com",
    projectId: "contact-form-33364",
    storageBucket: "contact-form-33364.firebasestorage.app",
    messagingSenderId: "427285399473",
    appId: "1:427285399473:web:040a1a87421c0fbec3df90",
    measurementId: "G-9N3GHZ23E0"
  };

  firebase.initializeApp(firebaseConfig);

  var contactFormDB = firebase.database().ref("ContactForm");

  document.getElementById("contactForm").addEventListener("submit", submitForm);

  function submitForm(e) {
    e.preventDefault();

    var name = document.getElementById("name").value;
    var email = document.getElementById("email").value;
    var message = document.getElementById("message").value;

    saveMessages(name, email,  message);

    Swal.fire({
      title: "✅ Message Sent!",
      text: "Your information has been saved successfully.",
      icon: "success",
      confirmButtonColor: "#1e5631"
    });

    document.getElementById("contactForm").reset();
  }

  function saveMessages(name, email,  message) {
    var newContactForm = contactFormDB.push();
    newContactForm.set({
      name: name,
      email: email,
   
      message: message
    });
  }
});











//  testimonials

    var slides = document.querySelector('.slides');
    var slide = document.querySelectorAll('.slide');
    var index = 0;
    function showSlide(i) {
      if (i >= slide.length) index = 0;
      if (i < 0) index = slide.length - 1;
      slides.style.transform = `translateX(-${index * 100}%)`;
    }
    document.getElementById('next').addEventListener('click', () => {
      index++;
      showSlide(index);
    });
    document.getElementById('prev').addEventListener('click', () => {
      index--;
      showSlide(index);
    });
    setInterval(() => {
      index++;
      showSlide(index);
    }, 3000);

// ALERT SEC

  document.addEventListener("DOMContentLoaded", function() {
    Swal.fire({
      title: "Welcome to our website!",
      text: "Explore our premium services and healthy cattle.",
      icon: "success",
      confirmButtonText: "Let's Go",
      background: "#fffef8",
      confirmButtonColor: "#1e5631",
      // timer: 5000,
      // timerProgressBar: true,
    });
  });

// Gallery Sec

function filterImages(category) {
  const items = document.querySelectorAll('.item');

  items.forEach(item => {
    if (category === 'all' || item.classList.contains(category)) {
      item.style.display = 'block';
    } else {
      item.style.display = 'none';
    }
  });
}