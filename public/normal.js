const grid = document.querySelector('#cards');

function renderCard(card) {
  return `<article class="card ready">
    <div class="card-header">
      <span>${card.label}</span>
      <span>ready</span>
    </div>
    ${card.html}
  </article>`;
}

async function boot() {
  const response = await fetch('/api/cards');
  const cards = await response.json();
  grid.innerHTML = cards.map(renderCard).join('');
}

boot().catch((error) => {
  console.error(error);
  grid.innerHTML = `<p role="alert">Could not load cards.</p>`;
});
