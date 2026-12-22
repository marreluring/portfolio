// Project dialogs. Native <dialog> handles focus trapping and focus return.
// Where View Transitions are supported, the project card morphs into its
// dialog and back; elsewhere CSS fades the dialog in and out.
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const hasTransitions = 'startViewTransition' in document;

if (hasTransitions) document.documentElement.classList.add('vt');

const openers = new WeakMap();

function swap(from, to, update) {
    if (!hasTransitions || reduceMotion.matches) {
        update();
        return;
    }

    from.style.viewTransitionName = 'project';
    const transition = document.startViewTransition(() => {
        from.style.viewTransitionName = '';
        to.style.viewTransitionName = 'project';
        update();
    });
    const cleanup = () => { to.style.viewTransitionName = ''; };
    transition.finished.then(cleanup, cleanup);
}

const openDialog = (dialog, opener) => {
    openers.set(dialog, opener);
    swap(dialog.closest('.item'), dialog, () => dialog.showModal());
};
const closeDialog = dialog => swap(dialog, dialog.closest('.item'), () => dialog.close());

// Load a project's images on first hover or focus so they are ready when it opens.
function preload(item) {
    item.querySelectorAll('img[loading="lazy"]').forEach(img => { img.loading = 'eager'; });
}

document.querySelectorAll('.projects .item').forEach(item => {
    ['pointerenter', 'focusin', 'touchstart'].forEach(type => {
        item.addEventListener(type, () => preload(item), { once: true, passive: true });
    });
});

document.querySelectorAll('[data-open]').forEach(btn => {
    btn.addEventListener('click', () => {
        openDialog(document.getElementById(btn.dataset.open), btn);
    });
});

document.querySelectorAll('dialog').forEach(dialog => {
    // The backdrop reports the dialog as the target, and so does its padding,
    // so check the pointer is outside the box.
    dialog.addEventListener('click', e => {
        if (e.target !== dialog) return;
        const r = dialog.getBoundingClientRect();
        const outside = e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
        if (outside) closeDialog(dialog);
    });
    dialog.addEventListener('cancel', e => {
        e.preventDefault();
        closeDialog(dialog);
    });
    dialog.querySelectorAll('form[method="dialog"]').forEach(form => {
        form.addEventListener('submit', e => {
            e.preventDefault();
            closeDialog(dialog);
        });
    });
    dialog.addEventListener('close', () => {
        dialog.scrollTop = 0;
        // Return focus to the card that opened the dialog. Safari doesn't focus
        // buttons on click, so the browser can't restore it on its own.
        const opener = openers.get(dialog);
        if (opener) opener.focus({ preventScroll: true });
    });
});
