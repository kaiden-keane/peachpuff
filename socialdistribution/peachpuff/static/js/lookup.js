document.addEventListener("DOMContentLoaded", () => {
    const btn = document.getElementById("search-remote-btn");
    if (!btn) return;

    btn.addEventListener("click", (e) => {
        e.preventDefault();
        console.log("showing up");
        lookupButtonClick();
    });
});

function lookupButtonClick(event) {
    const overlay = document.createElement('div');
    overlay.className = "lookup-overlay-effect";

    const box = document.createElement('div');
    box.className = "lookup-popup-box";

    // close button
    const closeBtn = document.createElement('button');
    closeBtn.textContent = '×';
    closeBtn.className = "lookup-popup-close-btn";
    closeBtn.addEventListener('click', () => document.body.removeChild(overlay));

    box.appendChild(closeBtn);

    const form = document.createElement('form');
    form.setAttribute('method', 'post');
    form.setAttribute('action', '/authors/remote/lookup');
    form.setAttribute('id', 'lookup-form');

    const label = document.createElement('label');
    label.setAttribute('for', 'fqid-text');
    label.textContent = "Enter the remote author's full FQID URL:";

    const input = document.createElement('input');
    input.setAttribute('type', 'text');
    input.setAttribute('name', 'fqid-text');
    input.setAttribute('value', '');

    const button = document.createElement('button');
    button.setAttribute('type', 'submit');
    button.classList.add('lookup-submit');
    button.textContent = "Search";

    form.appendChild(label);
    form.appendChild(input);
    form.appendChild(button);

    box.appendChild(form);
    
    overlay.appendChild(box);

    overlay.addEventListener('click', e => {
        if (e.target === overlay) {
            document.body.removeChild(overlay);
        }
    });

    document.body.appendChild(overlay);
}
