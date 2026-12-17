
/* Nidhi Tangariya — Personal Archive */

// Our website interactions and animations
// will be added here as we build the homepage.

/* =================================

/* =================================
   ENHANCED SCROLL REVEAL ANIMATIONS
================================= */

const revealElements = document.querySelectorAll(`
    .about-preview,
    .education-section,
    .opportunities-section,
    .leadership-section,
    .photo-journal-section,
    .notes-section,
    .achievements-section,
    .contact-section,
    .achievement-category,
    .education-page-entry,
    .about-page-content,
    .scholarship-entry,
    .leadership-category,
    .photo-journal-intro,
    .photo-journal-gallery,
    .notes-content,
    .contact-container
`);

revealElements.forEach(element => {
    element.classList.add('reveal');
});

const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            revealObserver.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.08,
    rootMargin: '0px 0px -40px 0px'
});

revealElements.forEach(element => {
    revealObserver.observe(element);
});

/* =================================
   PAGE-TO-PAGE TRANSITIONS
================================= */

document.querySelectorAll('a[href]').forEach(link => {
    link.addEventListener('click', function(event) {

        const destination = this.getAttribute('href');

        if (
            !destination ||
            destination.startsWith('#') ||
            destination.startsWith('mailto:') ||
            destination.startsWith('tel:') ||
            this.target === '_blank' ||
            event.ctrlKey ||
            event.metaKey ||
            event.shiftKey ||
            event.altKey
        ) {
            return;
        }

        const url = new URL(destination, window.location.href);

        if (url.origin !== window.location.origin) {
            return;
        }

        event.preventDefault();

        document.body.classList.add('page-leaving');

        setTimeout(() => {
            window.location.href = url.href;
        }, 450);

    });
});
