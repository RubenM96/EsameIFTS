import Card from '@/components/Card';

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-solar-yellow/20 via-energy-green/10 to-solar-gray/5 py-20">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center mb-20">
          <h1 className="text-5xl md:text-6xl font-black bg-gradient-to-r from-solar-yellow via-energy-green to-solar-gray bg-clip-text text-transparent mb-8">
            Solar Tech Monitor
          </h1>
          <p className="text-xl md:text-2xl text-solar-yellow/80 max-w-3xl mx-auto leading-relaxed">
            Il tuo pannello di controllo per monitorare gli impianti solari e gestire le produzioni
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 gap-8">
          <Card
            title="📊 Impianti & Produzioni"
            description="Visualizza dati real-time, produzioni e previsioni meteo"
            href="/impianti"
            icon="☀️⚡"
          />
          <Card
            title="➕ Aggiungi Produzione"
            description="Registra facilmente i nuovi dati di produzione"
            href="/aggiungi"
            icon="📈✨"
          />
        </div>
      </div>
    </main>
  );
}
