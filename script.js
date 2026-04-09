document.querySelectorAll('nav a').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href').substring(1);
        
        // If it's Anasayfa link, scroll to top
        if (targetId === 'anasayfa') {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        } else {
            const targetElement = document.getElementById(targetId);
            if (targetElement) {
                const navHeight = document.querySelector('nav').offsetHeight;
                const contactBarHeight = document.querySelector('.contact-info-bar') ? document.querySelector('.contact-info-bar').offsetHeight : 0;
                const isH3Heading = targetElement.tagName === 'H3';
                
                let scrollPosition;
                if (isH3Heading) {
                    // For h3 headings, use getBoundingClientRect for accurate positioning
                    const rect = targetElement.getBoundingClientRect();
                    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
                    scrollPosition = scrollTop + rect.top - navHeight - contactBarHeight - 20;
                } else {
                    // For sections, use offsetTop
                    scrollPosition = targetElement.offsetTop - navHeight - contactBarHeight - 20;
                }
                
                window.scrollTo({
                    top: scrollPosition,
                    behavior: 'smooth'
                });
            }
        }
    });
});

const menuToggle = document.querySelector('.menu-toggle');
if (menuToggle) {
  menuToggle.addEventListener('click', function() {
    const navButtons = document.querySelector('.nav-buttons');
    if (navButtons) {
      navButtons.classList.toggle('active'); // Toggle visibility
    }
  });
}