import './style.css'

// Lucide Icons Initialization
lucide.createIcons();

// Mobile Navbar Menu Toggle
const menuBtn = document.getElementById('menu-btn');
const mobileMenu = document.getElementById('mobile-menu');

if (menuBtn && mobileMenu) {
  menuBtn.addEventListener('click', () => {
    const isHidden = mobileMenu.classList.contains('hidden');
    if (isHidden) {
      mobileMenu.classList.remove('hidden');
      menuBtn.innerHTML = '<i data-lucide="x" class="w-6 h-6"></i>';
    } else {
      mobileMenu.classList.add('hidden');
      menuBtn.innerHTML = '<i data-lucide="menu" class="w-6 h-6"></i>';
    }
    lucide.createIcons(); // Refresh new icon state
  });

  // Close Mobile Navbar when click link
  const mobileLinks = mobileMenu.querySelectorAll('a');
  mobileLinks.forEach(link => {
    link.addEventListener('click', () => {
      mobileMenu.classList.add('hidden');
      menuBtn.innerHTML = '<i data-lucide="menu" class="w-6 h-6"></i>';
      lucide.createIcons();
    });
  });
}

// Sticky Transparent/Opaque Navbar Scroll Effect
const navbar = document.getElementById('navbar');
if (navbar) {
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navbar.classList.add('shadow-md', 'bg-white/95');
      navbar.classList.remove('bg-white/70');
    } else {
      navbar.classList.remove('shadow-md', 'bg-white/95');
      navbar.classList.add('bg-white/70');
    }
  });
}

// Email Copy to Clipboard Script with Dynamic UI Toast Feedback
const copyEmailBtn = document.getElementById('copy-email-btn');
const copyToast = document.getElementById('copy-toast');
const emailToCopy = 'sahendadevi@gmail.com';

if (copyEmailBtn && copyToast) {
  copyEmailBtn.addEventListener('click', () => {
    navigator.clipboard.writeText(emailToCopy).then(() => {
      // Show Toast
      copyToast.classList.remove('opacity-0');
      copyToast.classList.add('opacity-100');

      // Hide Toast after 2 seconds
      setTimeout(() => {
        copyToast.classList.remove('opacity-100');
        copyToast.classList.add('opacity-0');
      }, 2000);
    }).catch(err => {
      console.error('Gagal menyalin email: ', err);
    });
  });
}

// native IntersectionObserver for dynamic scroll fade-in reveals
const revealElements = document.querySelectorAll('.reveal');
const revealObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('active');
      observer.unobserve(entry.target); // Trigger only once
    }
  });
}, {
  root: null,
  threshold: 0.12, // Trigger when 12% of the card is visible
  rootMargin: "0px 0px -50px 0px" // Slight offset
});

revealElements.forEach(element => {
  revealObserver.observe(element);
});

// Organization Documentation Modal Controller
const docModal = document.getElementById('doc-modal');
const modalOrgYear = document.getElementById('modal-org-year');
const modalOrgTitle = document.getElementById('modal-org-title');
const modalOrgRole = document.getElementById('modal-org-role');
const modalOrgDesc = document.getElementById('modal-org-desc');
const modalOrgImg = document.getElementById('modal-org-img');
const modalImgSpinner = document.getElementById('modal-img-spinner');
const modalImgFallback = document.getElementById('modal-img-fallback');
const modalCloseBtn = document.getElementById('modal-close-btn');
const modalFooterCloseBtn = document.getElementById('modal-footer-close-btn');

if (docModal) {
  // Select all organization items
  const orgItems = document.querySelectorAll('.org-item');
  
  orgItems.forEach(item => {
    item.addEventListener('click', () => {
      const slug = item.getAttribute('data-org-slug');
      const title = item.getAttribute('data-org-title');
      const role = item.getAttribute('data-org-role');
      const year = item.getAttribute('data-org-year');
      const desc = item.getAttribute('data-org-desc');

      // Populate text details
      if (modalOrgYear) modalOrgYear.textContent = year;
      if (modalOrgTitle) modalOrgTitle.textContent = title;
      if (modalOrgRole) modalOrgRole.textContent = role;
      if (modalOrgDesc) modalOrgDesc.textContent = desc;

      // Handle image and fallbacks elegantly
      if (modalOrgImg && modalImgSpinner && modalImgFallback) {
        modalImgSpinner.classList.remove('hidden', 'opacity-0');
        modalImgFallback.classList.add('hidden');
        modalOrgImg.classList.add('hidden');
        
        // Reset image attributes and event handlers
        modalOrgImg.onload = () => {
          modalImgSpinner.classList.add('opacity-0', 'hidden');
          modalImgFallback.classList.add('hidden');
          modalOrgImg.classList.remove('hidden');
        };

        modalOrgImg.onerror = () => {
          modalImgSpinner.classList.add('opacity-0', 'hidden');
          modalOrgImg.classList.add('hidden');
          modalImgFallback.classList.remove('hidden');
          const fallbackText = modalImgFallback.querySelector('p.text-xs');
          if (fallbackText) {
            fallbackText.textContent = `Fallback: no image found at assets/organisasi/${slug}/image.png`;
          }
        };

        // Trigger loading the organization image
        modalOrgImg.src = `/assets/organisasi/${slug}/image.png`;
        modalOrgImg.alt = `Dokumentasi Kegiatan ${title}`;
      }

      // Open Modal with smooth transition
      docModal.classList.remove('pointer-events-none', 'opacity-0');
      docModal.classList.add('opacity-100');
      
      const modalBox = docModal.querySelector('.bg-white');
      if (modalBox) {
        modalBox.classList.remove('scale-95');
        modalBox.classList.add('scale-100');
      }

      // Prevent background scrolling
      document.body.classList.add('overflow-hidden');
    });
  });

  // Close function
  const closeModal = () => {
    docModal.classList.add('pointer-events-none', 'opacity-0');
    docModal.classList.remove('opacity-100');

    const modalBox = docModal.querySelector('.bg-white');
    if (modalBox) {
      modalBox.classList.remove('scale-100');
      modalBox.classList.add('scale-95');
    }

    document.body.classList.remove('overflow-hidden');
    
    // Stop image loading/source to prevent late triggers
    if (modalOrgImg) {
      modalOrgImg.src = '';
    }
  };

  // Close triggers
  if (modalCloseBtn) modalCloseBtn.addEventListener('click', closeModal);
  if (modalFooterCloseBtn) modalFooterCloseBtn.addEventListener('click', closeModal);

  // Close when clicking outside of the modal container
  docModal.addEventListener('click', (e) => {
    if (e.target === docModal) {
      closeModal();
    }
  });

  // Close on Escape key press
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !docModal.classList.contains('pointer-events-none')) {
      closeModal();
    }
  });
}
