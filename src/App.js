import { useState } from 'react';

function App() {
  const [kata, setKata] = useState('');
  const [hasil, setHasil] = useState('');
  const [loading, setLoading] = useState(false);
  const [arah, setArah] = useState('id|ja');

  function terjemahkan() {
    if (kata === '') {
      alert('Tulis kata dulu!');
      return;
    }
    setLoading(true);
    setHasil('');
    fetch(`https://api.mymemory.translated.net/get?q=${kata}&langpair=${arah}`)
      .then(res => res.json())
      .then(data => {
        var teks = data.responseData.translatedText;
        if (!teks && data.matches && data.matches.length > 0) {
          teks = data.matches[0].translation;
        }
        if (!teks) {
          teks = 'Terjemahan tidak ditemukan';
        }
        setHasil(teks);
        setLoading(false);
      });
  }

  return (
    <div style={{minHeight: '100vh', backgroundColor: '#f0f4f8',
      display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
      <div style={{backgroundColor: 'white', padding: '40px',
        borderRadius: '20px', boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
        width: '500px'}}>

        {/* Header */}
        <h1 style={{textAlign: 'center', color: '#1D9E75',
          fontSize: '32px', marginBottom: '8px'}}>
          🇮🇩 🇯🇵 Kamus Indonesia-Jepang
        </h1>
        <p style={{textAlign: 'center', color: '#555', marginBottom: '24px'}}>
          Terjemahkan kata Indonesia ke Jepang dan sebaliknya
        </p>

        {/* Pilih arah terjemahan */}
        <div style={{display: 'flex', gap: '8px', marginBottom: '16px', justifyContent: 'center'}}>
          <button onClick={() => setArah('id|ja')}
            style={{padding: '8px 16px', borderRadius: '8px', cursor: 'pointer',
            backgroundColor: arah === 'id|ja' ? '#1D9E75' : '#eee',
            color: arah === 'id|ja' ? 'white' : '#333', border: 'none', fontSize: '14px'}}>
            🇮🇩 Indonesia → Jepang 🇯🇵
          </button>
          <button onClick={() => setArah('ja|id')}
            style={{padding: '8px 16px', borderRadius: '8px', cursor: 'pointer',
            backgroundColor: arah === 'ja|id' ? '#1D9E75' : '#eee',
            color: arah === 'ja|id' ? 'white' : '#333', border: 'none', fontSize: '14px'}}>
            🇯🇵 Jepang → Indonesia 🇮🇩
          </button>
        </div>

        {/* Input */}
        <input
          value={kata}
          onChange={e => setKata(e.target.value)}
          onKeyPress={e => e.key === 'Enter' && terjemahkan()}
          placeholder={arah === 'id|ja' ? 'Tulis kata Indonesia...' : 'Tulis kata Jepang...'}
          style={{width: '100%', padding: '14px', fontSize: '18px',
          borderRadius: '10px', border: '2px solid #1D9E75',
          marginBottom: '12px', boxSizing: 'border-box'}}
        />

        {/* Tombol */}
        <button onClick={terjemahkan}
          style={{width: '100%', padding: '14px', fontSize: '18px',
          backgroundColor: '#1D9E75', color: 'white', border: 'none',
          borderRadius: '10px', cursor: 'pointer', marginBottom: '20px'}}>
          Terjemahkan
        </button>

        {/* Hasil */}
        {loading && (
          <div style={{textAlign: 'center', color: '#555', fontSize: '16px'}}>
            Menerjemahkan...
          </div>
        )}
        {hasil && !loading && (
          <div style={{backgroundColor: '#f0f4f8', padding: '20px',
            borderRadius: '12px', textAlign: 'center'}}>
            <p style={{color: '#555', fontSize: '14px', margin: '0 0 8px'}}>Hasil terjemahan:</p>
            <p style={{color: '#1D9E75', fontSize: '28px', fontWeight: 'bold', margin: '0'}}>
              {hasil}
            </p>
          </div>
        )}

      </div>
    </div>
  );
}

export default App;