import { useState } from 'react';

// Adres backendu - konfigurowany zmienna srodowiskowa (patrz lekcja 14).
// Vite udostepnia zmienne z prefiksem VITE_ w import.meta.env.
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';

export default function App() {
  const [a, setA] = useState(2);
  const [b, setB] = useState(3);
  const [wynik, setWynik] = useState(null);
  const [status, setStatus] = useState('');

  async function dodaj() {
    setStatus('Wysylam zapytanie do backendu...');
    try {
      const res = await fetch(`${API_URL}/dodaj`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ a: Number(a), b: Number(b) }),
      });
      const data = await res.json();
      setWynik(data.wynik);
      setStatus('OK');
    } catch (err) {
      setStatus(`Blad polaczenia z backendem (${API_URL}): ${err.message}`);
    }
  }

  return (
    <div style={{ fontFamily: 'sans-serif', maxWidth: 400, margin: '2rem auto' }}>
      <h1>DevOps kurs - frontend</h1>
      <p>Backend API: <code>{API_URL}</code></p>
      <input type="number" value={a} onChange={(e) => setA(e.target.value)} />
      {' + '}
      <input type="number" value={b} onChange={(e) => setB(e.target.value)} />
      {' '}
      <button onClick={dodaj}>Dodaj</button>
      {wynik !== null && <p>Wynik: <strong>{wynik}</strong></p>}
      <p style={{ color: '#666', fontSize: '0.9em' }}>{status}</p>
    </div>
  );
}
