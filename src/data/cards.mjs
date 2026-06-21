export const cardOrder = ['itinerary', 'flight', 'localTips'];

export const delays = {
  itinerary: 400,
  localTips: 1000,
  flight: 3000,
};

const cardContentByName = {
  itinerary: {
    label: 'Itinerary',
    html: `<div class="summary">
      <div class="badge">KRK</div>
      <div>
        <h2>Morning flight to Krakow</h2>
        <p>Taxi pickup at 06:40, client workshop at 10:30.</p>
      </div>
    </div>`,
  },
  localTips: {
    label: 'Local tips',
    html: `<ul class="list">
      <li><strong>Coffee</strong><span>Karma Coffee opens at 08:00 near the venue.</span></li>
      <li><strong>Transit</strong><span>Tram 20 is faster than rideshare after 16:00.</span></li>
      <li><strong>Dinner</strong><span>Book early around Kazimierz on Fridays.</span></li>
    </ul>`,
  },
  flight: {
    label: 'Flight status',
    html: `<ul class="list">
      <li><strong>LO3905</strong><span>Boarding expected at gate 24.</span></li>
      <li><strong>07:35</strong><span>Departure currently on time.</span></li>
      <li><strong>Seat 12A</strong><span>Carry-on only, no checked luggage.</span></li>
    </ul>`,
  },
};

function wait(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export function getCardMeta(name) {
  return {
    ...cardContentByName[name],
    tag: `${delays[name]}ms`,
  };
}

export async function loadCard(name) {
  await wait(delays[name]);

  return {
    name,
    ...getCardMeta(name),
  };
}

export function loadAllCards() {
  return Promise.all(cardOrder.map(loadCard));
}
