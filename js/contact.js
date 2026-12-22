// The address is assembled on click so it never appears in the HTML or in
// the source as a complete string that scrapers can match.
const emailCard = document.getElementById('email-card');

if (emailCard) {
    emailCard.addEventListener('click', () => {
        const parts = ['marcus.larsson', 'volvo', 'com'];
        const address = parts[0] + '@' + parts[1] + '.' + parts[2];

        const link = document.createElement('a');
        link.className = emailCard.className;
        link.href = 'mailto:' + address;
        link.append(...emailCard.childNodes);

        link.querySelector('p').textContent = address;

        const action = link.querySelector('.card-link');
        const arrow = document.createElement('span');
        arrow.setAttribute('aria-hidden', 'true');
        arrow.textContent = '\u2192';
        action.replaceChildren('Send an email ', arrow);

        emailCard.replaceWith(link);
        link.focus();
    });
}
