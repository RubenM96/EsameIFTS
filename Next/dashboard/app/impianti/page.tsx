'use client';
import ImpiantiList from '@/components/ImpiantiList';

export default function ImpiantiPage() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-solar-yellow/10 via-energy-green/10 to-solar-gray/5 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <h1 className="text-5xl md:text-6xl font-black bg-gradient-to-r from-solar-yellow via-energy-green to-solar-gray bg-clip-text text-transparent mb-6">
            Impianti Solari
          </h1>
          <p className="text-xl md:text-2xl text-solar-yellow/80 max-w-3xl mx-auto leading-relaxed">
            Monitoraggio real-time delle produzioni e previsioni meteo per i tuoi impianti
          </p>
        </div>
        <ImpiantiList/>
      </div>
    </main>
  );
}
