const STORAGE_KEY = 'e-voting-osis-data';

function readStorage() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : { candidates: [], votes: {}, voters: [] };
  } catch (error) {
    console.warn('Storage read failed', error);
    return { candidates: [], votes: {}, voters: [] };
  }
}

function writeStorage(data) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

function seedDefaultCandidates() {
  const data = readStorage();
  if (data.candidates.length === 0) {
    data.candidates = [
      { id: crypto.randomUUID(), name: 'Ayu Lestari', votes: 0 },
      { id: crypto.randomUUID(), name: 'Rizky Pratama', votes: 0 },
      { id: crypto.randomUUID(), name: 'Nadia Safitri', votes: 0 }
    ];
    data.votes = {};
    data.voters = [];
    writeStorage(data);
  }
  return readStorage();
}

function getData() {
  return seedDefaultCandidates();
}

function saveData(data) {
  writeStorage(data);
}
