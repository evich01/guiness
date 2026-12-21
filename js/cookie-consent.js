// Cookie Consent Banner
window.onload = function() {
    const cookieConsent = document.createElement('div');
    cookieConsent.id = 'cookie-consent';
    cookieConsent.innerHTML = `
        <p class="cookie-text">We use cookies to enhance your experience. By continuing to visit this site, you agree to our use of cookies.</p>
        <div class="btns">
        <button id='accept-cookies' class="cookie-btn accept-btn">Accept</button>
        <button id='decline-cookies' class="cookie-btn decline-btn">Decline</button>
        </div>
    `;

    document.body.appendChild(cookieConsent);

    const acceptBtn = document.getElementById('accept-cookies');
    const declineBtn = document.getElementById('decline-cookies');

    acceptBtn.addEventListener('click', () => {
        document.cookie = 'cookieConsent=true; max-age=86400; path=/'; // 24 hours
        cookieConsent.style.display = 'none';
    });

    declineBtn.addEventListener('click', () => {
        document.cookie = 'cookieConsent=false; max-age=86400; path=/'; // 24 hours
        cookieConsent.style.display = 'none';
    });

    // Check if cookie consent already given
    if (document.cookie.includes('cookieConsent=true') || document.cookie.includes('cookieConsent=false')) {
        cookieConsent.style.display = 'none';
    }
};