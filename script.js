const navToggle = document.getElementById('navToggle');
const navMenu   = document.getElementById('navMenu');
const navOverlay= document.getElementById('navOverlay');

navToggle.addEventListener('click', () => {
  navToggle.classList.toggle('active');
  navMenu.classList.toggle('active');
  navOverlay.classList.toggle('active');
});

navOverlay.addEventListener('click', () => {
  navToggle.classList.remove('active');
  navMenu.classList.remove('active');
  navOverlay.classList.remove('active');
});

/* AUTO CLOSE ON CLICK */
document.querySelectorAll('#navMenu a').forEach(link => {
  link.addEventListener('click', () => {
    navToggle.classList.remove('active');
    navMenu.classList.remove('active');
    navOverlay.classList.remove('active');
  });
});

/* ACTIVE LINK ON SCROLL */
const sections = document.querySelectorAll('section');
const navLinks = document.querySelectorAll('nav a');

window.addEventListener('scroll', () => {
  let current = '';

  sections.forEach(section => {
    const sectionTop = section.offsetTop - 150;
    if(scrollY >= sectionTop){
      current = section.getAttribute('id');
    }
  });

  navLinks.forEach(link => {
    link.classList.remove('active');
    if(link.getAttribute('href') === `#${current}`){
      link.classList.add('active');
    }
  });
});
let lastScroll = 0;
const nav = document.querySelector('nav');

window.addEventListener('scroll', () => {
  const currentScroll = window.pageYOffset;

  if(currentScroll > lastScroll && currentScroll > 120){
    nav.style.transform = 'translateY(-100%)';
  } else {
    nav.style.transform = 'translateY(0)';
  }

  lastScroll = currentScroll;
});


// SCROLL REVEAL
const boxes = document.querySelectorAll(".box");

window.addEventListener("scroll", () => {
  const trigger = window.innerHeight * 0.85;

  boxes.forEach(box => {
    const top = box.getBoundingClientRect().top;
    if(top < trigger){
      box.style.opacity = 1;
      box.style.transform = "translateY(0)";
    }
  });
});

boxes.forEach(box => {
  box.style.opacity = 0;
  box.style.transform = "translateY(50px)";
  box.style.transition = "0.6s ease";
});
// CONTACT ICON ANIMATION
const contactIcons = document.querySelectorAll('.contact-icon');

window.addEventListener('scroll', () => {
  const trigger = window.innerHeight * 0.85;

  contactIcons.forEach(icon => {
    const top = icon.getBoundingClientRect().top;
    if(top < trigger){
      icon.style.opacity = 1;
      icon.style.transform = 'translateY(0)';
    }
  });
});

contactIcons.forEach(icon => {
  icon.style.opacity = 0;
  icon.style.transform = 'translateY(40px)';
  icon.style.transition = '0.6s ease';
});
// CURSOR FOLLOW
const cursor = document.querySelector('.cursor');

window.addEventListener('mousemove', e => {
  cursor.style.top = e.clientY + 'px';
  cursor.style.left = e.clientX + 'px';
});

// PROJECT SCROLL REVEAL
const projects = document.querySelectorAll('.project-card');

projects.forEach(p => {
  p.style.opacity = 0;
  p.style.transform = 'translateY(60px)';
  p.style.transition = '0.8s ease';
});

window.addEventListener('scroll', () => {
  const trigger = window.innerHeight * 0.85;

  projects.forEach(p => {
    const top = p.getBoundingClientRect().top;
    if(top < trigger){
      p.style.opacity = 1;
      p.style.transform = 'translateY(0)';
    }
  });
});
