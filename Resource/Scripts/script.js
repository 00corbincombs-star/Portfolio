console.log("Welcome to Corbin's Portfolio!");


document.querySelectorAll('nav a, .button').forEach(link => {
    link.addEventListener('click', function(event) {
        const target = document.querySelector(this.getAttribute('href'));

        if (target) {
            event.preventDefault();
            target.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});


const emailButton = document.querySelector('.email-button');

if (emailButton) {
    emailButton.addEventListener('click', function() {
        console.log("Opening email application...");
    });
}


const footer = document.querySelector('footer p');

if (footer) {
    footer.textContent = 
        `© ${new Date().getFullYear()} Corbin | Professional Portfolio`;
}

