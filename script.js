// Toggle menu for mobile
document.getElementById('menu-toggle').addEventListener('click', () => {
  document.querySelector('.nav-links').classList.toggle('active');
});

// Fake contact form submission
function sendMessage(e) {
  e.preventDefault();
  const name = document.getElementById('name').value;
  alert(`Thanks for your message, ${name}!`);
  e.target.reset();
}

// Toggle menu for mobile
document.getElementById('menu-toggle').addEventListener('click', () => {
  document.querySelector('.nav-links').classList.toggle('active');
});

// Fake contact form submission
function sendMessage(e) {
  e.preventDefault();
  const name = document.getElementById('name').value;
  alert(`Thanks for your message, ${name}!`);
  e.target.reset();
}

// Smooth scroll
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    e.preventDefault();
    document.querySelector(this.getAttribute('href')).scrollIntoView({
      behavior: 'smooth'
    });
  });
});
