document.addEventListener('DOMContentLoaded', () => {
  const page = document.body.dataset.page;
  const data = getData();

  if (page === 'vote') {
    renderCandidates();
    renderResults();
    attachVoteEvents();
    updateWelcomeMessage();
    document.getElementById('logout-btn')?.addEventListener('click', () => {
      localStorage.removeItem('e-voting-osis-current-voter');
      window.location.href = 'login.html';
    });
  }

  if (window.location.pathname.includes('login.html')) {
    const loginForm = document.getElementById('login-form');
    loginForm?.addEventListener('submit', (event) => {
      event.preventDefault();
      const name = document.getElementById('voter-name').value.trim();
      const studentId = document.getElementById('student-id').value.trim();
      if (!name || !studentId) return;

      const currentData = getData();
      const alreadyVoted = currentData.voters.includes(studentId);
      if (alreadyVoted) {
        alert('This student ID has already voted.');
        return;
      }

      localStorage.setItem('e-voting-osis-current-voter', JSON.stringify({ name, studentId }));
      window.location.href = 'index.html';
    });
  }

  function renderCandidates() {
    const container = document.getElementById('candidate-list');
    if (!container) return;

    const currentVoter = JSON.parse(localStorage.getItem('e-voting-osis-current-voter') || 'null');
    const currentData = getData();

    if (!currentVoter) {
      window.location.href = 'login.html';
      return;
    }

    container.innerHTML = '';
    currentData.candidates.forEach((candidate) => {
      const card = document.createElement('article');
      card.className = 'candidate-card';
      card.innerHTML = `
        <div class="candidate-card__info">
          <h3>${candidate.name}</h3>
          <p>Vote for ${candidate.name}</p>
        </div>
        <button class="button button--primary" data-candidate-id="${candidate.id}">Vote</button>
      `;
      container.appendChild(card);
    });
  }

  function attachVoteEvents() {
    const container = document.getElementById('candidate-list');
    if (!container) return;

    container.addEventListener('click', (event) => {
      const button = event.target.closest('[data-candidate-id]');
      if (!button) return;

      const currentVoter = JSON.parse(localStorage.getItem('e-voting-osis-current-voter') || 'null');
      const currentData = getData();
      if (!currentVoter) return;

      if (currentData.voters.includes(currentVoter.studentId)) {
        alert('You already voted.');
        return;
      }

      const candidateId = button.getAttribute('data-candidate-id');
      const targetCandidate = currentData.candidates.find((candidate) => candidate.id === candidateId);
      if (!targetCandidate) return;

      currentData.candidates = currentData.candidates.map((candidate) =>
        candidate.id === candidateId ? { ...candidate, votes: candidate.votes + 1 } : candidate
      );
      currentData.voters.push(currentVoter.studentId);
      currentData.votes[currentVoter.studentId] = candidateId;
      saveData(currentData);
      renderCandidates();
      renderResults();
      updateWelcomeMessage();
    });
  }

  function renderResults() {
    const resultsContainer = document.getElementById('results-list');
    if (!resultsContainer) return;

    const currentData = getData();
    const sorted = [...currentData.candidates].sort((a, b) => b.votes - a.votes);
    resultsContainer.innerHTML = sorted
      .map(
        (candidate) => `
          <div class="result-item">
            <div>
              <h3>${candidate.name}</h3>
              <p>${candidate.votes} vote${candidate.votes === 1 ? '' : 's'}</p>
            </div>
            <span class="vote-count">${candidate.votes}</span>
          </div>
        `
      )
      .join('');
  }

  function updateWelcomeMessage() {
    const welcome = document.getElementById('welcome-message');
    if (!welcome) return;

    const currentVoter = JSON.parse(localStorage.getItem('e-voting-osis-current-voter') || 'null');
    const currentData = getData();
    const hasVoted = currentVoter ? currentData.voters.includes(currentVoter.studentId) : false;
    welcome.textContent = currentVoter
      ? `Welcome, ${currentVoter.name}. ${hasVoted ? 'You have already cast your vote.' : 'Please choose one candidate.'}`
      : 'Please log in to vote.';
  }
});
