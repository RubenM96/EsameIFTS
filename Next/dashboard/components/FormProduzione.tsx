'use client';

import { useState, useEffect } from 'react';
import { Impianto } from '@/types';

export default function FormProduzione() {
  const [formData, setFormData] = useState({
    idImpianto: 0,
    data: '',
    kwhProdotti: '',
    oreFunzionamento: ''
  });
  const [impianti, setImpianti] = useState<Impianto[]>([]);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  useEffect(() => {
    fetch('https://localhost:7137/api/impianti')
      .then(res => res.json())
      .then(data => {
        setImpianti(data);
        // Seleziona primo impianto di default
        if (data.length > 0) {
          setFormData(prev => ({ ...prev, idImpianto: data[0].id }));
        }
      });
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');

    const payload = {
      idImpianto: parseInt(formData.idImpianto.toString()),
      data: formData.data + 'T00:00:00', // Formato esatto API
      kwhProdotti: parseFloat(formData.kwhProdotti),
      oreFunzionamento: parseFloat(formData.oreFunzionamento)
    };

    try {
      const res = await fetch('https://localhost:7137/api/produzioni', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      if (res.ok) {
        setMessage('✅ Produzione aggiunta!');
        setFormData({ idImpianto: 0, data: '', kwhProdotti: '', oreFunzionamento: '' });
      } else {
        setMessage('❌ Errore server');
      }
    } catch {
      setMessage('❌ Errore connessione');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto bg-white rounded-2xl shadow-xl p-8">
      <h2 className="text-3xl font-bold text-solar-gray mb-8 text-center">➕ Nuova Produzione</h2>
      
      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label className="block text-sm font-bold text-solar-gray mb-2">Impianto</label>
          <select
            required
            value={formData.idImpianto}
            onChange={(e) => setFormData({ ...formData, idImpianto: parseInt(e.target.value) })}
            className="w-full p-3 border-2 border-solar-yellow/30 rounded-xl focus:ring-4 focus:ring-solar-yellow/20 focus:border-solar-yellow"
          >
            <option value={0}>Seleziona...</option>
            {impianti.map(impianto => (
              <option key={impianto.id} value={impianto.id}>
                {impianto.nomeParco}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-bold text-solar-gray mb-2">Data</label>
          <input
            required
            type="date"
            value={formData.data}
            onChange={(e) => setFormData({ ...formData, data: e.target.value })}
            className="w-full p-3 border-2 border-solar-yellow/30 rounded-xl focus:ring-4 focus:ring-solar-yellow/20 focus:border-solar-yellow"
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-bold text-solar-gray mb-2">kWh</label>
            <input
              required
              type="number"
              step="0.01"
              value={formData.kwhProdotti}
              onChange={(e) => setFormData({ ...formData, kwhProdotti: e.target.value })}
              className="w-full p-3 border-2 border-energy-green/30 rounded-xl focus:ring-4 focus:ring-energy-green/20 focus:border-energy-green"
            />
          </div>
          <div>
            <label className="block text-sm font-bold text-solar-gray mb-2">Ore</label>
            <input
              required
              type="number"
              step="0.01"
              max="24"
              value={formData.oreFunzionamento}
              onChange={(e) => setFormData({ ...formData, oreFunzionamento: e.target.value })}
              className="w-full p-3 border-2 border-energy-green/30 rounded-xl focus:ring-4 focus:ring-energy-green/20 focus:border-energy-green"
            />
          </div>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-gradient-to-r from-solar-yellow to-energy-green text-white py-4 px-6 rounded-2xl font-bold text-lg hover:shadow-lg transform hover:-translate-y-1 transition-all disabled:opacity-50"
        >
          {loading ? '⏳ Salvataggio...' : '✅ Aggiungi Produzione'}
        </button>
      </form>

      {message && (
        <div className={`mt-6 p-4 rounded-xl font-bold text-center ${
          message.includes('✅') 
            ? 'bg-energy-green/20 text-energy-green border-2 border-energy-green/50' 
            : 'bg-red-100 text-red-700 border-2 border-red-300'
        }`}>
          {message}
        </div>
      )}
    </div>
  );
}
