document.addEventListener("DOMContentLoaded", () => {
    const btn = document.getElementById("search-remote-btn");
    if (!btn) return;

    btn.addEventListener("click", (e) => {
        e.preventDefault();
        console.log("showing up");
        lookupButtonClick();
    });
});

// https://stackoverflow.com/questions/23349883/how-to-pass-csrf-token-to-javascript-file-in-django
function getCookie(name) {
    var cookieValue = null;
    if (document.cookie && document.cookie != '') {
        var cookies = document.cookie.split(';');
        for (var i = 0; i < cookies.length; i++) {
            var cookie = cookies[i].trim();
            // Does this cookie string begin with the name we want?
            if (cookie.substring(0, name.length + 1) == (name + '=')) {
                cookieValue = decodeURIComponent(cookie.substring(name.length + 1));
                break;
            }
        }
    }
    return cookieValue;
}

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
    const csrf_token = document.createElement('input');
    csrf_token.name="csrfmiddlewaretoken";
    csrf_token.type="hidden";
    csrf_token.value=getCookie("csrftoken");
    form.appendChild(csrf_token);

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
