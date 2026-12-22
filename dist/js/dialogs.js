// Project dialogs: native <dialog> handles Escape, focus trapping and focus return.
document.querySelectorAll('[data-open]').forEach(btn => {
    btn.addEventListener('click', () => {
        document.getElementById(btn.dataset.open).showModal();
    });
});

document.querySelectorAll('dialog').forEach(dialog => {
    // A click on the backdrop targets the dialog element itself.
    dialog.addEventListener('click', e => {
        if (e.target === dialog) dialog.close();
    });
    dialog.addEventListener('close', () => {
        dialog.scrollTop = 0;
    });
});
