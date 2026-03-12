let inp = document.querySelector('input');
let btn = document.querySelector('button');
let ul = document.querySelector('ul');

btn.addEventListener('click', function () {
    if (inp.value.trim().length === 0) return;

    let task = document.createElement('li');

    let tickmark = document.createElement('div');
    tickmark.classList.add('tick');
    task.appendChild(tickmark);

    let text = document.createElement('span');
    text.innerText = inp.value;
    task.appendChild(text);

    let delBtn = document.createElement('i');
    delBtn.classList.add('fa-solid', 'fa-xmark', 'delete');
    task.appendChild(delBtn);

    inp.value = "";
    ul.appendChild(task);
});


ul.addEventListener('click', function (event) {
    let target = event.target;

    if (target.classList.contains('delete')) {
        target.parentElement.remove();
    }

    // TOGGLE task done (tick + cutmark + opacity
    else if (target.tagName === "LI" || target.classList.contains('tick') || target.tagName === "SPAN") {
        let li = target.closest('li');
        let tickDiv = li.querySelector('.tick');
        let span = li.querySelector('span');

        // Toggle tick circle
        tickDiv.classList.toggle('ticked');

        // Add/remove check icon
        let checkIcon = tickDiv.querySelector('i');
        if (!checkIcon) {
            checkIcon = document.createElement('i');
            checkIcon.classList.add('fa-solid', 'fa-check');
            tickDiv.appendChild(checkIcon);
        } else {
            checkIcon.remove();
        }

        // Toggle dashed text and opacity
        span.classList.toggle('cutmark');
    }
});