import { cardOrder, getCardMeta } from '../data/cards.mjs';
import { escapeHtml } from './escape-html.mjs';

export function renderSkeletonCard(name) {
  const { label, tag } = getCardMeta(name);

  return `<article class="card skeleton" aria-busy="true">
    <div class="card-header">
      <span>${escapeHtml(label)}</span>
      <span>${escapeHtml(tag)}</span>
    </div>
    <div class="line wide"></div>
    <div class="line"></div>
    <div class="line short"></div>
  </article>`;
}

export function renderReadyCard(card) {
  return `<article class="card ready">
    <div class="card-header">
      <span>${escapeHtml(card.label)}</span>
      <span>ready</span>
    </div>
    ${card.html}
  </article>`;
}

export function renderSkeletonGrid() {
  return cardOrder.map(renderSkeletonCard).join('');
}

export function renderDpuSkeletonGrid() {
  return cardOrder
    .map((name) => `<?start name="card-${name}">${renderSkeletonCard(name)}<?end>`)
    .join('');
}

export function renderDpuPatch(card) {
  return `<template for="card-${card.name}">${renderReadyCard(card)}</template>`;
}
