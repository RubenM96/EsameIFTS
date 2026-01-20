import FormProduzione from '@/components/FormProduzione';

export default function AggiungiPage() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-energy-green/10 via-solar-yellow/10 to-solar-gray/5 py-20">
      <div className="max-w-4xl mx-auto px-4">
        <div className="text-center mb-20">
          <h1 className="text-5xl md:text-6xl font-black bg-gradient-to-r from-energy-green via-solar-yellow to-solar-gray bg-clip-text text-transparent mb-6">
            ➕ Nuova Produzione
          </h1>
          <p className="text-xl md:text-2xl text-solar-yellow max-w-2xl mx-auto leading-relaxed">
            Registra i dati di produzione del tuo impianto solare
          </p>
        </div>
        <FormProduzione />
      </div>
    </main>
  );
}
