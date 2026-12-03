/* =========================================================
   AI Prompt Playground — script.js
   Handles: validation, submission, history rendering,
   character counting, and simulated "AI processing" delay.
   ========================================================= */

// ----- Element references -----
const promptForm      = document.getElementById('prompt-form');
const promptInput     = document.getElementById('prompt-input');
const errorMessage    = document.getElementById('error-message');
const charCounter     = document.getElementById('char-counter');

const submitBtn       = document.getElementById('submit-btn');
const btnText         = document.getElementById('btn-text');
const btnSpinner      = document.getElementById('btn-spinner');
const clearInputBtn   = document.getElementById('clear-input-btn');

const historyList     = document.getElementById('history-list');
const historyCount    = document.getElementById('history-count');
const emptyState      = document.getElementById('empty-state');
const clearHistoryBtn = document.getElementById('clear-history-btn');

const MAX_CHARS = 500;

// In-memory store of submitted prompts: { id, text, time }
let promptHistory = [];

/* ---------------------------------------------------------
   Character counter — updates live as the user types
--------------------------------------------------------- */
promptInput.addEventListener('input', () => {
  const length = promptInput.value.length;
  charCounter.textContent = `${length} / ${MAX_CHARS}`;

  charCounter.classList.toggle('char-counter--limit', length >= MAX_CHARS);

  // Clear any existing error as soon as the user starts typing valid content
  if (promptInput.value.trim().length > 0) {
    clearError();
  }
});

/* ---------------------------------------------------------
   Form submission — validate, simulate processing, then add
--------------------------------------------------------- */
promptForm.addEventListener('submit', (event) => {
  event.preventDefault();

  const value = promptInput.value.trim();

  // --- Validation: block empty prompts ---
  if (value.length === 0) {
    showError('Please enter a prompt before submitting.');
    promptInput.focus();
    return;
  }

  clearError();
  setLoadingState(true);

  // Simulate AI processing delay (1 second)
  setTimeout(() => {
    addPromptToHistory(value);
    promptForm.reset();
    charCounter.textContent = `0 / ${MAX_CHARS}`;
    setLoadingState(false);
    promptInput.focus();
  }, 1000);
});

/* ---------------------------------------------------------
   Clear the textarea manually (without submitting)
--------------------------------------------------------- */
clearInputBtn.addEventListener('click', () => {
  promptInput.value = '';
  charCounter.textContent = `0 / ${MAX_CHARS}`;
  clearError();
  promptInput.focus();
});

/* ---------------------------------------------------------
   Clear the entire prompt history
--------------------------------------------------------- */
clearHistoryBtn.addEventListener('click', () => {
  if (promptHistory.length === 0) return;

  const confirmed = confirm('Clear all prompt history? This cannot be undone.');
  if (!confirmed) return;

  promptHistory = [];
  renderHistory();
});

/* ---------------------------------------------------------
   Helper: show / hide the loading state on the submit button
--------------------------------------------------------- */
function setLoadingState(isLoading) {
  submitBtn.disabled = isLoading;

  // Set both the hidden attribute and an explicit inline style so the
  // spinner reliably shows/hides regardless of CSS specificity rules.
  btnSpinner.hidden = !isLoading;
  btnSpinner.style.display = isLoading ? 'inline-block' : 'none';

  btnText.textContent = isLoading ? 'Processing...' : 'Submit Prompt';
}

/* ---------------------------------------------------------
   Helper: show an inline validation error
--------------------------------------------------------- */
function showError(message) {
  errorMessage.textContent = message;
  errorMessage.classList.add('visible');
  promptInput.classList.add('input-error');

  // Remove the shake-trigger class after animation completes so it
  // can be re-triggered on a subsequent invalid submission
  promptInput.addEventListener('animationend', () => {
    promptInput.classList.remove('input-error');
  }, { once: true });
}

/* ---------------------------------------------------------
   Helper: clear the validation error
--------------------------------------------------------- */
function clearError() {
  errorMessage.textContent = '';
  errorMessage.classList.remove('visible');
}

/* ---------------------------------------------------------
   Add a new prompt object to history and re-render
--------------------------------------------------------- */
function addPromptToHistory(text) {
  const entry = {
    id: Date.now(),
    text,
    time: new Date(),
  };

  // Newest prompt appears at the top of the list
  promptHistory.unshift(entry);
  renderHistory();
}

/* ---------------------------------------------------------
   Remove a single prompt from history by id
--------------------------------------------------------- */
function removePrompt(id) {
  promptHistory = promptHistory.filter((entry) => entry.id !== id);
  renderHistory();
}

/* ---------------------------------------------------------
   Format a Date object as a friendly time string
--------------------------------------------------------- */
function formatTime(date) {
  return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

/* ---------------------------------------------------------
   Render the full history list into the DOM
--------------------------------------------------------- */
function renderHistory() {
  // Clear existing content
  historyList.innerHTML = '';

  // Update the count badge
  historyCount.textContent = `${promptHistory.length} prompt${promptHistory.length === 1 ? '' : 's'}`;

  // Show empty state if there's nothing to display
  if (promptHistory.length === 0) {
    historyList.appendChild(emptyState);
    return;
  }

  // Build a card for each prompt entry
  promptHistory.forEach((entry, index) => {
    const card = document.createElement('article');
    card.className = 'prompt-entry';

    const header = document.createElement('div');
    header.className = 'prompt-entry__header';

    const indexBadge = document.createElement('span');
    indexBadge.className = 'prompt-entry__index';
    indexBadge.textContent = `#${promptHistory.length - index}`;

    const timeStamp = document.createElement('span');
    timeStamp.className = 'prompt-entry__time';
    timeStamp.textContent = formatTime(entry.time);

    const deleteBtn = document.createElement('button');
    deleteBtn.className = 'prompt-entry__delete';
    deleteBtn.setAttribute('aria-label', 'Delete this prompt');
    deleteBtn.textContent = '✕';
    deleteBtn.addEventListener('click', () => removePrompt(entry.id));

    // Group timestamp + delete button on the right side
    const rightGroup = document.createElement('div');
    rightGroup.style.display = 'flex';
    rightGroup.style.alignItems = 'center';
    rightGroup.style.gap = '10px';
    rightGroup.appendChild(timeStamp);
    rightGroup.appendChild(deleteBtn);

    header.appendChild(indexBadge);
    header.appendChild(rightGroup);

    const textEl = document.createElement('p');
    textEl.className = 'prompt-entry__text';
    textEl.textContent = entry.text;

    card.appendChild(header);
    card.appendChild(textEl);

    historyList.appendChild(card);
  });
}

// ----- Initial render on page load -----
renderHistory();
