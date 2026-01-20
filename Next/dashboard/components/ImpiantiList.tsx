'use client';

import { useEffect, useState } from 'react';
import { Impianto, Produzione } from '@/types';

export default function ImpiantiList() {
  const [impianti, setImpianti] = useState<Impianto[]>([]);
  const [produzioni, setProduzioni] = useState<Produzione[]>([]);
  const [meteo, setMeteo] = useState<Record<number, string>>({});
  const [loading, setLoading] = useState(true);
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [dateFilter, setDateFilter] = useState<string>(''); // Input value per il filtro data
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  // Carico impianti e produzioni
  useEffect(() => {
    Promise.all([
      fetch('https://localhost:7137/api/impianti').then(res => res.json()),
      fetch('https://localhost:7137/api/produzioni').then(res => res.json())
    ])
      .then(([impiantiData, produzioniData]) => {
        setImpianti(impiantiData);
        setProduzioni(produzioniData);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [refreshTrigger]);

  // Carico il meteo quando ho gli impianti
  useEffect(() => {
    const fetchMeteo = async () => {
      const results: Record<number, string> = {};

      for (const impianto of impianti) {
        try {
          const res = await fetch(
            `https://api.open-meteo.com/v1/forecast?latitude=${impianto.latitudine}&longitude=${impianto.longitudine}&daily=shortwave_radiation_sum&timezone=Europe/Rome`
          );
          const data = await res.json();
          results[impianto.id] =
            data.daily?.shortwave_radiation_sum?.[0]?.toFixed(1) || 'N/D';
        } catch {
          results[impianto.id] = 'N/D';
        }
      }

      setMeteo(results);
    };

    if (impianti.length > 0) {
      fetchMeteo();
    }
  }, [impianti]);

  const getProduzioniByImpianto = (idImpianto: number) => {
    if (!dateFilter) {
      // Mostra ultime 3 produzioni se non c'è filtro data
      return produzioni.filter(p => p.idImpianto === idImpianto).slice(0, 3);
    }
    
    // Filtra per data specifica (formato YYYY-MM-DD) - confronto esatto senza timezone
    return produzioni.filter(p => {
      const prodDate = new Date(p.data).toLocaleDateString('sv'); // YYYY-MM-DD
      return p.idImpianto === idImpianto && prodDate === dateFilter;
    });
  };

  const handleDateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setDateFilter(e.target.value);
    setSelectedDate(e.target.value ? new Date(e.target.value) : null);
  };

  const clearDateFilter = () => {
    setDateFilter('');
    setSelectedDate(null);
  };

  // Funzione per verificare allarme guasto
  const checkGuasto = (impianto: Impianto, produzioniImpianto: Produzione[]) => {
    const radiazione = parseFloat(meteo[impianto.id]?.replace('N/D', '0') || '0');
    const todayProduzioni = produzioniImpianto.filter(p => 
      new Date(p.data).toLocaleDateString('sv') === new Date().toLocaleDateString('sv')
    );
    
    if (radiazione > 5 && todayProduzioni.length === 0) {
      return true;
    }
    
    return false;
  };

  if (loading) {
    return (
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {[...Array(3)].map((_, i) => (
          <div key={i} className="bg-white rounded-2xl p-8 animate-pulse h-96" />
        ))}
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Selettore data e refresh */}
      <div className="bg-white rounded-2xl p-6 shadow-xl border border-solar-yellow/20">
        <div className="flex flex-col md:flex-row gap-4 items-start md:items-center">
          <div className="flex-1">
            <label className="block text-lg font-bold text-solar-gray mb-2">
              📅 Seleziona una data specifica:
            </label>
            <div className="flex gap-4 items-center">
              <input
                type="date"
                value={dateFilter}
                onChange={handleDateChange}
                className="px-4 py-2 border border-solar-yellow/50 rounded-xl focus:ring-2 focus:ring-solar-yellow focus:border-transparent bg-solar-yellow/5 text-solar-gray"
              />
              {dateFilter && (
                <button
                  onClick={clearDateFilter}
                  className="px-6 py-2 bg-energy-green/20 hover:bg-energy-green/40 text-energy-green font-bold rounded-xl transition-all"
                >
                  Rimuovi filtro
                </button>
              )}
            </div>
            {dateFilter && (
              <p className="mt-2 text-sm text-solar-gray/70">
                Visualizzando dati per: {new Date(dateFilter).toLocaleDateString('it-IT')}
              </p>
            )}
          </div>
          

        </div>
      </div>

      {/* Lista impianti */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {impianti.map((impianto) => {
          const produzioniImpianto = getProduzioniByImpianto(impianto.id);
          const hasGuasto = checkGuasto(impianto, produzioniImpianto);

          return (
            <div
              key={impianto.id}
              className={`rounded-2xl p-8 hover:shadow-2xl hover:-translate-y-2 transition-all border-2 ${
                hasGuasto 
                  ? 'border-red-500/50 bg-red-50/50 shadow-red-200 shadow-2xl' 
                  : 'bg-white shadow-xl border border-solar-yellow/20'
              }`}
            >
              <h3 className="text-2xl font-black bg-gradient-to-r from-solar-yellow to-energy-green bg-clip-text text-transparent mb-6">
                {impianto.nomeParco}
              </h3>

              <div className="space-y-2 mb-6 p-4 bg-solar-yellow/10 rounded-xl">
                <p>
                  <span className="font-bold text-solar-gray">Potenza:</span>{' '}
                  {impianto.capacitaMaxKw} kW
                </p>
                <p>
                  <span className="font-bold text-solar-gray">📍:</span>{' '}
                  {impianto.latitudine.toFixed(4)}, {impianto.longitudine.toFixed(4)}
                </p>
              </div>

              <div className="mb-6">
                <h4 className="font-bold text-xl text-solar-gray mb-4 flex items-center">
                  ⚡ Produzioni
                  {dateFilter && (
                    <span className="ml-2 text-sm text-solar-yellow font-normal">
                      ({new Date(dateFilter).toLocaleDateString('it-IT')})
                    </span>
                  )}
                </h4>
                
                {produzioniImpianto.length > 0 ? (
                  produzioniImpianto.map((prod) => (
                    <div
                      key={prod.id}
                      className="flex justify-between p-3 bg-energy-green/10 rounded-lg mb-2"
                    >
                      <span>
                        {new Date(prod.data).toLocaleDateString('it-IT')}
                      </span>
                      <span className="font-bold text-energy-green">
                        {prod.kwhProdotti} kWh
                      </span>
                    </div>
                  ))
                ) : (
                  <div className="text-center py-8">
                    <p className="text-3xl mb-2">📊</p>
                    {dateFilter ? (
                      <p className="text-solar-gray/50 font-medium">
                        Dato non disponibile
                      </p>
                    ) : (
                      <p className="text-solar-gray/50">
                        Nessuna produzione
                      </p>
                    )}
                  </div>
                )}
              </div>

              <div className="p-4 bg-gradient-to-r from-solar-yellow/20 to-energy-green/20 rounded-xl mb-4">
                <p className="text-lg font-bold text-solar-gray">
                  ☀️ Radiazione:{' '}
                  <span className="text-2xl text-solar-yellow">
                    {meteo[impianto.id] ?? '...'} W/m²
                  </span>
                </p>
              </div>

              {/* Allarme guasto */}
              {hasGuasto && (
                <div className="p-4 bg-gradient-to-r from-red-500/20 to-orange-500/20 border border-red-500/30 rounded-xl">
                  <div className="flex items-center gap-3">
                    <div className="text-2xl">⚠️</div>
                    <div>
                      <p className="font-bold text-lg text-red-600 mb-1">
                        Allarme guasto
                      </p>
                      <p className="text-sm text-red-600/80">
                        Radiazione alta ma nessuna produzione oggi
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
