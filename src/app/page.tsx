export default function Home() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#faf9f6] px-6 py-16 text-neutral-900 sm:px-8">
      <div className="w-full max-w-[640px]">
        <h1 className="text-5xl font-medium tracking-widest text-neutral-900 sm:text-6xl">
          FENIA
        </h1>

        <div className="mt-4 h-px w-16 bg-amber-600/70" aria-hidden />

        <h2 className="mt-8 text-lg leading-relaxed text-neutral-700 sm:text-xl">
          Fenotipare digitală dinamică și Inteligență Artificială pentru
          selecția asistată în ameliorarea florii-soarelui
        </h2>

        <p className="mt-6 text-base leading-relaxed text-neutral-500">
          FENIA dezvoltă și validează experimental o tehnologie de fenotipare
          digitală a culturilor de câmp, care combină achiziția de imagini prin
          dronă, modele de inteligență artificială și o platformă digitală de
          interpretare. Scopul este transformarea imaginilor în indicatori
          agronomici obiectivi, care să sprijine evaluarea plantelor și procesul
          de selecție în programele de ameliorare.
        </p>

        <p className="mt-14 text-sm text-neutral-400">
          Proiect în derulare · Timișoara, România
        </p>
      </div>
    </main>
  );
}
