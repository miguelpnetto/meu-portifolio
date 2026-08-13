/**
 * Main Interactive Logic for José Miguel Portfolio
 */

document.addEventListener('DOMContentLoaded', () => {
  const header = document.querySelector('.header');
  const hamburger = document.querySelector('.hamburger');
  const navMenu = document.querySelector('.nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');

  // Sticky Navbar on Scroll
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }

    // Scroll active link highlight and dynamic URL hash update
    let currentSection = '';
    const sections = document.querySelectorAll('section[id]');
    sections.forEach(section => {
      const sectionTop = section.offsetTop - 120;
      const sectionHeight = section.offsetHeight;
      if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
        currentSection = section.getAttribute('id');
      }
    });

    if (currentSection) {
      navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${currentSection}`) {
          link.classList.add('active');
        }
      });

      // Dynamically update URL hash in address bar without scrolling jump
      if (window.location.hash !== `#${currentSection}`) {
        history.replaceState(null, null, `#${currentSection}`);
      }
    }
  });

  // Mobile Menu Toggle
  if (hamburger) {
    hamburger.addEventListener('click', () => {
      navMenu.classList.toggle('active');
      hamburger.querySelector('i').classList.toggle('fa-xmark');
      hamburger.querySelector('i').classList.toggle('fa-bars');
    });
  }

  // Close Mobile Menu on link click
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      if (navMenu.classList.contains('active')) {
        navMenu.classList.remove('active');
        if (hamburger) {
          hamburger.querySelector('i').classList.remove('fa-xmark');
          hamburger.querySelector('i').classList.add('fa-bars');
        }
      }
    });
  });

  // Contact Form Handler with FormSubmit AJAX Integration
  const contactForm = document.getElementById('contact-form');
  const formAlert = document.getElementById('form-alert');

  if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      
      const submitBtn = contactForm.querySelector('button[type="submit"]');
      const originalText = submitBtn.innerHTML;

      const currentLang = localStorage.getItem('preferred_lang') || 'pt';
      const submittingText = currentLang === 'en' ? 'Sending...' : 'Enviando...';
      const successText = currentLang === 'en' 
        ? 'Message sent successfully! I will reply shortly.' 
        : 'Mensagem enviada com sucesso! Em breve responderei.';
      const errorText = currentLang === 'en'
        ? 'Error sending message. Please try again or email directly.'
        : 'Erro ao enviar mensagem. Tente novamente ou envie um e-mail direto.';

      submitBtn.disabled = true;
      submitBtn.innerHTML = `<i class="fa-solid fa-circle-notch fa-spin"></i> ${submittingText}`;

      try {
        const formData = new FormData(contactForm);
        formData.append('_captcha', 'false');

        const response = await fetch('https://formsubmit.co/ajax/jmiguelpnetto@gmail.com', {
          method: 'POST',
          headers: {
            'Accept': 'application/json'
          },
          body: formData
        });

        if (response.ok) {
          submitBtn.disabled = false;
          submitBtn.innerHTML = originalText;
          
          if (formAlert) {
            formAlert.className = 'form-alert success';
            formAlert.innerHTML = `<i class="fa-solid fa-circle-check"></i> ${successText}`;
            formAlert.style.display = 'block';
            contactForm.reset();

            setTimeout(() => {
              formAlert.style.display = 'none';
            }, 7000);
          }
        } else {
          throw new Error('FormSubmit response not ok');
        }
      } catch (err) {
        console.error('Contact form submission error:', err);
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalText;

        if (formAlert) {
          formAlert.className = 'form-alert error';
          formAlert.innerHTML = `<i class="fa-solid fa-circle-xmark"></i> ${errorText}`;
          formAlert.style.display = 'block';
        }
      }
    });
  }
});
