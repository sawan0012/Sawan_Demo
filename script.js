document.addEventListener('DOMContentLoaded', () => {
    // Smooth scrolling for navigation links
    document.querySelectorAll('header nav ul li a').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault(); // Prevent default anchor jump

            const targetId = this.getAttribute('href'); // Get the href value (e.g., "#about")
            const targetSection = document.querySelector(targetId); // Select the target section

            if (targetSection) {
                // Scroll smoothly to the target section
                window.scrollTo({
                    top: targetSection.offsetTop - document.querySelector('header').offsetHeight, // Adjust for fixed header
                    behavior: 'smooth'
                });
            }
        });
    });

    // Example: "Apply Now" button click handler in Hero section
    const applyNowBtn = document.querySelector('.hero .btn');
    if (applyNowBtn) {
        applyNowBtn.addEventListener('click', (e) => {
            e.preventDefault(); // Prevent default button action (if it were a submit button)
            alert('Redirecting to Admissions Portal! (This is a placeholder alert)');
            // In a real scenario, you'd navigate to an admissions form page or open a modal.
            // window.location.href = '#admissions'; // Could also scroll down
            const admissionsSection = document.getElementById('admissions');
            if (admissionsSection) {
                window.scrollTo({
                    top: admissionsSection.offsetTop - document.querySelector('header').offsetHeight,
                    behavior: 'smooth'
                });
            }
        });
    }

    // Example: Contact Form Submission (Client-side simulation)
    const contactForm = document.querySelector('.contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault(); // Prevent actual form submission (page reload)

            const name = contactForm.querySelector('input[type="text"]').value;
            const email = contactForm.querySelector('input[type="email"]').value;
            const message = contactForm.querySelector('textarea').value;

            // Basic client-side validation
            if (!name || !email || !message) {
                alert('Please fill in all fields.');
                return;
            }

            // Simulate sending data (in a real app, this would be an AJAX call to a server)
            console.log('Contact Form Submitted:');
            console.log('Name:', name);
            console.log('Email:', email);
            console.log('Message:', message);

            alert('Thank you for your message, ' + name + '! We will get back to you soon.');

            // Clear the form fields
            contactForm.reset();

            // In a real application, you would send this data to a backend server.
            // fetch('/api/contact', {
            //     method: 'POST',
            //     headers: {
            //         'Content-Type': 'application/json',
            //     },
            //     body: JSON.stringify({ name, email, message }),
            // })
            // .then(response => response.json())
            // .then(data => {
            //     console.log('Server response:', data);
            //     alert('Message sent successfully!');
            //     contactForm.reset();
            // })
            // .catch((error) => {
            //     console.error('Error:', error);
            //     alert('There was an error sending your message. Please try again.');
            // });
        });
    }

    // Example: Newsletter Subscription (Client-side simulation using Local Storage)
    const newsletterForm = document.querySelector('.newsletter-form');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const emailInput = newsletterForm.querySelector('input[type="email"]');
            const email = emailInput.value;

            if (!email || !email.includes('@')) {
                alert('Please enter a valid email address.');
                return;
            }

            // --- SIMULATED DATA STORAGE using localStorage ---
            let subscribedEmails = JSON.parse(localStorage.getItem('subscribedEmails')) || [];

            if (subscribedEmails.includes(email)) {
                alert('This email is already subscribed!');
            } else {
                subscribedEmails.push(email);
                localStorage.setItem('subscribedEmails', JSON.stringify(subscribedEmails));
                console.log('Subscribed Emails (Local Storage):', subscribedEmails);
                alert('Thank you for subscribing, ' + email + '!');
                emailInput.value = ''; // Clear the input field
            }

            // In a real scenario, this would also be sent to a backend server to a proper database.
        });
    }
});