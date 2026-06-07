// Mobile menu toggle
document.querySelector('.mobile-toggle').addEventListener('click', function() {
  document.querySelector('.mobile-nav').classList.toggle('open');
});

// Close mobile nav on link click
document.querySelectorAll('.mobile-nav a').forEach(function(link) {
  link.addEventListener('click', function() {
    document.querySelector('.mobile-nav').classList.remove('open');
  });
});

// Header scroll effect
window.addEventListener('scroll', function() {
  var header = document.getElementById('site-header');
  if (window.scrollY > 100) {
    header.style.background = 'rgba(10,25,41,0.95)';
    header.style.boxShadow = '0 2px 20px rgba(0,0,0,0.3)';
  } else {
    header.style.background = '#0a1929';
    header.style.boxShadow = 'none';
  }
});

// Video play
document.getElementById('videoThumb').addEventListener('click', function(e) {
  e.preventDefault();
  var embed = document.getElementById('videoEmbed');
  var thumb = document.getElementById('videoThumb');
  embed.querySelector('iframe').src = 'https://www.youtube.com/embed/lQq5EwP_Lyg?autoplay=1';
  embed.style.display = 'block';
  thumb.style.display = 'none';
});

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(function(anchor) {
  anchor.addEventListener('click', function(e) {
    var target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// Scroll animation (fade in on scroll)
var observerOptions = { threshold: 0.1, rootMargin: '0px 0px -50px 0px' };
var observer = new IntersectionObserver(function(entries) {
  entries.forEach(function(entry) {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
      observer.unobserve(entry.target);
    }
  });
}, observerOptions);

document.querySelectorAll('.bento-item, .course-card, .service-card, .medical-item, .status-card').forEach(function(el) {
  el.style.opacity = '0';
  el.style.transform = 'translateY(30px)';
  el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
  observer.observe(el);
});

// Active nav highlight on scroll
var sections = document.querySelectorAll('section[id]');
window.addEventListener('scroll', function() {
  var scrollPos = window.scrollY + 100;
  sections.forEach(function(section) {
    var top = section.offsetTop;
    var height = section.offsetHeight;
    var id = section.getAttribute('id');
    if (scrollPos >= top && scrollPos < top + height) {
      document.querySelectorAll('.nav-menu > li > a').forEach(function(a) {
        a.classList.remove('active');
      });
      var activeLink = document.querySelector('.nav-menu a[href="#' + id + '"]');
      if (activeLink) activeLink.classList.add('active');
    }
  });
});
