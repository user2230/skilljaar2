// Drag & Drop voor projectcards
const cards = document.querySelectorAll('.project-card');
const container = document.querySelector('.projects');

let dragged = null;

cards.forEach(card => {
    card.addEventListener('dragstart', (e) => {
        dragged = card;
        card.classList.add('dragging');
        setTimeout(() => card.style.display = 'none', 0);
    });
    card.addEventListener('dragend', (e) => {
        card.classList.remove('dragging');
        dragged.style.display = '';
        dragged = null;
    });
});

container.addEventListener('dragover', (e) => {
    e.preventDefault();
    const afterElement = getDragAfterElement(container, e.clientX);
    if (afterElement == null) {
        container.appendChild(dragged);
    } else {
        container.insertBefore(dragged, afterElement);
    }
});

function getDragAfterElement(container, x) {
    const draggableElements = [...container.querySelectorAll('.project-card:not([style*="display: none"])')];
    return draggableElements.reduce((closest, child) => {
        const box = child.getBoundingClientRect();
        const offset = x - box.left - box.width / 2;
        if (offset < 0 && offset > closest.offset) {
            return { offset: offset, element: child };
        } else {
            return closest;
        }
    }, { offset: Number.NEGATIVE_INFINITY }).element;
}