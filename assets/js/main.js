/**
 * Main
 */

'use strict';

let menu, animate;

(function () {
  // Initialize menu
  //-----------------

  let layoutMenuEl = document.querySelectorAll('#layout-menu');
  layoutMenuEl.forEach(function (element) {
    menu = new Menu(element, {
      orientation: 'vertical',
      closeChildren: false
    });
    // Change parameter to true if you want scroll animation
    window.Helpers.scrollToActive((animate = false));
    window.Helpers.mainMenu = menu;
  });

  // Initialize menu togglers and bind click on each
  let menuToggler = document.querySelectorAll('.layout-menu-toggle');
  menuToggler.forEach(item => {
    item.addEventListener('click', event => {
      event.preventDefault();
      window.Helpers.toggleCollapsed();
    });
  });

  // Display menu toggle (layout-menu-toggle) on hover with delay
  let delay = function (elem, callback) {
    let timeout = null;
    elem.onmouseenter = function () {
      // Set timeout to be a timer which will invoke callback after 300ms (not for small screen)
      if (!Helpers.isSmallScreen()) {
        timeout = setTimeout(callback, 300);
      } else {
        timeout = setTimeout(callback, 0);
      }
    };

    elem.onmouseleave = function () {
      // Clear any timers set to timeout
      document.querySelector('.layout-menu-toggle').classList.remove('d-block');
      clearTimeout(timeout);
    };
  };
  if (document.getElementById('layout-menu')) {
    delay(document.getElementById('layout-menu'), function () {
      // not for small screen
      if (!Helpers.isSmallScreen()) {
        document.querySelector('.layout-menu-toggle').classList.add('d-block');
      }
    });
  }

  // Display in main menu when menu scrolls
  let menuInnerContainer = document.getElementsByClassName('menu-inner'),
    menuInnerShadow = document.getElementsByClassName('menu-inner-shadow')[0];
  if (menuInnerContainer.length > 0 && menuInnerShadow) {
    menuInnerContainer[0].addEventListener('ps-scroll-y', function () {
      if (this.querySelector('.ps__thumb-y').offsetTop) {
        menuInnerShadow.style.display = 'block';
      } else {
        menuInnerShadow.style.display = 'none';
      }
    });
  }

  // Init helpers & misc
  // --------------------

  // Init BS Tooltip
  const tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'));
  tooltipTriggerList.map(function (tooltipTriggerEl) {
    return new bootstrap.Tooltip(tooltipTriggerEl);
  });

  // Accordion active class
  const accordionActiveFunction = function (e) {
    if (e.type == 'show.bs.collapse' || e.type == 'show.bs.collapse') {
      e.target.closest('.accordion-item').classList.add('active');
    } else {
      e.target.closest('.accordion-item').classList.remove('active');
    }
  };

  const accordionTriggerList = [].slice.call(document.querySelectorAll('.accordion'));
  const accordionList = accordionTriggerList.map(function (accordionTriggerEl) {
    accordionTriggerEl.addEventListener('show.bs.collapse', accordionActiveFunction);
    accordionTriggerEl.addEventListener('hide.bs.collapse', accordionActiveFunction);
  });

  // Auto update layout based on screen size
  window.Helpers.setAutoUpdate(true);

  // Toggle Password Visibility
  window.Helpers.initPasswordToggle();

  // Speech To Text
  window.Helpers.initSpeechToText();

  // Manage menu expanded/collapsed with templateCustomizer & local storage
  //------------------------------------------------------------------

  // If current layout is horizontal OR current window screen is small (overlay menu) than return from here
  if (window.Helpers.isSmallScreen()) {
    return;
  }

  // If current layout is vertical and current window screen is > small

  // Auto update menu collapsed/expanded based on the themeConfig
  window.Helpers.setCollapsed(true, false);
})();



document.addEventListener("DOMContentLoaded", function() {
    // ==========================================
    // 1. Theme Toggle Logic (Light/Dark Mode)
    // ==========================================
    const themeToggle = document.getElementById('theme-toggle');
    if (themeToggle) { // Check lagaya hai taaki agar kisi page pe button na ho to error na aaye
        const icon = themeToggle.querySelector('i');
        const body = document.documentElement; 

        themeToggle.addEventListener('click', function() {
            body.classList.toggle('dark-style');
            body.classList.toggle('light-style');

            if (body.classList.contains('dark-style')) {
                icon.classList.replace('bx-moon', 'bx-sun');
            } else {
                icon.classList.replace('bx-sun', 'bx-moon');
            }
        });
    }

    // ==========================================
    // 2. Sidebar Auto-Active Logic
    // ==========================================
    
    // URL se page ka naam nikalna (jaise 'allbuses.html'). 
    // .split('#')[0] isliye lagaya hai kyunki aapke pichle screenshot mein URL ke end mein '#' tha.
    let currentUrl = window.location.pathname.split('/').pop().split('?')[0].split('#')[0];
    
    // Agar URL khali hai, toh default index.html maan lo
    if (currentUrl === '') currentUrl = 'index.html';

    // Dashboard wale hardcoded 'active' ko clear karna
    document.querySelectorAll('.menu-inner .menu-item').forEach(item => {
        item.classList.remove('active', 'open');
    });

    // Saare sidebar links ko check karna
    let navLinks = document.querySelectorAll('.menu-inner .menu-link');
    navLinks.forEach(link => {
        let href = link.getAttribute('href');
        
        // Agar link ka href humare current page se match karta hai
        if (href && href.includes(currentUrl)) {
            
            // 1. Current list item ko active karein
            let currentLi = link.closest('.menu-item');
            if (currentLi) currentLi.classList.add('active');

            // 2. Agar ye link kisi dropdown (Manage Buses) ke andar hai, 
            // toh us parent dropdown ko bhi 'active' aur 'open' karein
            let parentMenu = link.closest('.menu-sub');
            if (parentMenu) {
                let parentLi = parentMenu.closest('.menu-item');
                if (parentLi) {
                    parentLi.classList.add('active', 'open');
                }
                
                // 3. Agar dropdown ke andar bhi dropdown hai (Documents -> View Documents)
                let grandParentMenu = parentLi.closest('.menu-sub');
                if (grandParentMenu) {
                    let grandParentLi = grandParentMenu.closest('.menu-item');
                    if (grandParentLi) grandParentLi.classList.add('active', 'open');
                }
            }
        }
    });
});