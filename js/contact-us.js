(function() {
    // Initialize EmailJS
    emailjs.init('SJBHCtFLcWOOz2who');

    // Function to show feedback messages
    function showFeedbackMessage(formMessage, message, now, type) {
        const feedback = document.createElement('div');
        feedback.className = `submission-message ${type === 'success' ? 'submission-success' : 'submission-error'}`;
        feedback.innerHTML = `
            <span class="feedback-icon">${type === 'success' ? '✓' : '✗'}</span>
            <span class="feedback-text">${message}</span>
        `;
        formMessage.innerHTML = '';
        formMessage.appendChild(feedback);
        setTimeout(() => {
            if (formMessage.contains(feedback)) {
                feedback.remove();
            }
        }, now);
    }

    // Function to validate form inputs
    function validateForm(name, email, message) {
        if (!name || !email || !message) {
            return { valid: false, message: 'Please fill in all fields.' };
        }
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            return { valid: false, message: 'Please enter a valid email address.' };
        }
        if (name.length > 100) {
            return { valid: false, message: 'Name must be less than 100 characters.' };
        }
        if (message.length > 1000) {
            return { valid: false, message: 'Message must be less than 1000 characters.' };
        }
        return { valid: true };
    }

    // Function to handle form submission
    function handleFormSubmission(form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();

            const serviceID = 'service_xpmt5sl';
            const templateID = 'template_gjqg1eg';
            const formMessage = form.querySelector('#form-message');
            const submitButton = form.querySelector('button[type="submit"]');

            // Get form input values
            const name = form.querySelector('input[name="name"]').value.trim();
            const email = form.querySelector('input[name="email"]').value.trim();
            const message = form.querySelector('textarea[name="message"]').value.trim();

            // Validate form
            const validation = validateForm(name, email, message);
            if (!validation.valid) {
                showFeedbackMessage(formMessage, validation.message, 5000, 'error');
                return;
            }

            // Disable submit button to prevent multiple submissions
            submitButton.disabled = true;

            // Send form data via EmailJS
            emailjs.sendForm(serviceID, templateID, form)
                .then(function() {
                    showFeedbackMessage(formMessage, 'Message sent successfully!', 5000, 'success');
                    form.reset();
                }, function(error) {
                    showFeedbackMessage(formMessage, 'Failed to send message. Please try again later.', 5000, 'error');
                    console.error('EmailJS Error:', error);
                })
                .finally(function() {
                    submitButton.disabled = false;
                });
        });
    }

    // Initialize all forms with class 'contact-form'
    document.addEventListener('DOMContentLoaded', function() {
        const forms = document.querySelectorAll('.contact-form form');
        if (forms.length === 0) {
            console.warn('No contact forms found.');
            return;
        }
        forms.forEach(form => handleFormSubmission(form));
    });
})();