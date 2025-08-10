const prevButton = document.getElementById('prev');
const nextButton = document.getElementById('next');
const items = document.querySelectorAll('.item');
const dots = document.querySelectorAll('.dot');
const numberIndicator = document.querySelector('.numbers');

let active = 0;
const total = items.length;

function update(direction) {
  items[active].classList.remove('active');
  dots[active].classList.remove('active');

  if (direction > 0) {
    active++;
    if (active === total) active = 0;
  } else if (direction < 0) {
    active--;
    if (active < 0) active = total - 1;
  }

  items[active].classList.add('active');
  dots[active].classList.add('active');

  numberIndicator.textContent = (active + 1).toString().padStart(2, '0');
}

prevButton.addEventListener('click', () => update(-1));
nextButton.addEventListener('click', () => update(1));
