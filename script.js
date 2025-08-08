
let selected = [];
const maxCards = 5;
const displayArea = document.getElementById('selected-display');
const buttons = document.getElementById('buttons');

const sortOrder = ["a", "k", "q", "j", "10", "9", "8", "7", "6", "5", "4", "3", "2"];

function updateDisplay() {
  displayArea.innerHTML = '';
  const wrapper = document.createElement('div');
  wrapper.className = 'hand-wrapper';

  selected.forEach(src => {
    const img = document.createElement('img');
    img.src = src;
    wrapper.appendChild(img);
  });

  if (selected.length === maxCards) {
    wrapper.classList.add('large-hand');
    document.querySelectorAll('.card-row').forEach(row => row.style.display = 'none');
  } else {
    wrapper.classList.remove('large-hand');
    document.querySelectorAll('.card-row').forEach(row => row.style.display = '');
  }

  displayArea.appendChild(wrapper);
}

function cardClick(e) {
  const img = e.target;
  const src = img.src;
  const isGeneric = src.includes('cards/') && !src.match(/[cdhs]\.png$/i);
  if (!isGeneric && selected.includes(src)) return;
  if (selected.length >= maxCards) return;
  selected.push(src);

  // Sort selected hand immediately after adding
  selected.sort((a, b) => {
    const ra = sortOrder.findIndex(r => a.toLowerCase().includes("/" + r));
    const rb = sortOrder.findIndex(r => b.toLowerCase().includes("/" + r));
    return ra - rb;
  });

  img.classList.add('selected');
  updateDisplay();
}

function resetSelection() {
  selected = [];
  document.querySelectorAll('.card-row img').forEach(img => {
    img.classList.remove('selected');
  });
  updateDisplay();
}

window.onload = () => {
  document.querySelectorAll('.card-row img').forEach(img => {
    img.addEventListener('click', cardClick);
  });
  updateDisplay();
};


// Show prize input when hand is revealed
function showPrizeInput() {
  const prizeInput = document.getElementById("prizeInputContainer");
  if (prizeInput) prizeInput.style.display = "block";
}
