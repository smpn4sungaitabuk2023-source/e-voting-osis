document.addEventListener('DOMContentLoaded', () => {
  const adminLoginForm = document.getElementById('admin-login-form');
  const adminDashboard = document.getElementById('admin-dashboard');
  const adminResults = document.getElementById('admin-results');

  const adminLoggedIn = sessionStorage.getItem('e-voting-admin-auth') === 'true';
  if (adminLoggedIn) {
    adminDashboard?.classList.remove('hidden');
    adminLoginForm?.classList.add('hidden');
    renderAdminResults();
  }

  adminLoginForm?.addEventListener('submit', (event) => {
    event.preventDefault();
    const username = document.getElementById('admin-username').value;
    const password = document.getElementById('admin-password').value;

    if (username === 'admin' && password === 'admin123') {
      sessionStorage.setItem('e-voting-admin-auth', 'true');
      adminDashboard?.classList.remove('hidden');
      adminLoginForm?.classList.add('hidden');
      renderAdminResults();
    } else {
      alert('Invalid admin credentials.');
    }
  });

  document.getElementById('add-candidate-form')?.addEventListener('submit', (event) => {
    event.preventDefault();
    const candidateName = document.getElementById('candidate-name').value.trim();
    if (!candidateName) return;

    const currentData = getData();
    currentData.candidates.push({ id: crypto.randomUUID(), name: candidateName, votes: 0 });
    saveData(currentData);
    document.getElementById('candidate-name').value = '';
    renderAdminResults();
  });

  document.getElementById('reset-votes-btn')?.addEventListener('click', () => {
    const currentData = getData();
    currentData.candidates = currentData.candidates.map((candidate) => ({ ...candidate, votes: 0 }));
    currentData.voters = [];
    currentData.votes = {};
    saveData(currentData);
    renderAdminResults();
  });

  document.getElementById('logout-admin-btn')?.addEventListener('click', () => {
    sessionStorage.removeItem('e-voting-admin-auth');
    adminDashboard?.classList.add('hidden');
    adminLoginForm?.classList.remove('hidden');
    adminResults.innerHTML = '';
  });

  function renderAdminResults() {
    if (!adminResults) return;
    const currentData = getData();
    const sorted = [...currentData.candidates].sort((a, b) => b.votes - a.votes);
    adminResults.innerHTML = sorted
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
});
