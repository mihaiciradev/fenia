import SideRays from "@/components/SideRays";

export default function Home() {
  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#060605] px-6 py-16 sm:px-8">
      {/* Animated rays background */}
      <div className="pointer-events-none absolute inset-0 z-0">
        <SideRays
          rayColor1="#EAB308"
          rayColor2="#96c8ff"
          origin="top-right"
          speed={3}
          intensity={2}
          spread={2}
          tilt={0}
          saturation={1.5}
          blend={0.75}
          falloff={1.6}
          opacity={1}
        />
      </div>

      {/* Contrast overlay to keep text legible over the rays */}
      <div
        className="pointer-events-none absolute inset-0 z-[1] bg-[radial-gradient(120%_120%_at_15%_85%,rgba(6,6,5,0.92)_0%,rgba(6,6,5,0.55)_45%,rgba(6,6,5,0)_75%)]"
        aria-hidden
      />

      {/* Content */}
      <div className="relative z-10 w-full max-w-[640px]">
        <h1 className="text-6xl font-bold leading-none tracking-[0.18em] text-[#faf7f0] sm:text-7xl">
          FENIA
        </h1>

        <div
          className="mt-6 h-[2px] w-20 bg-[#EAB308] shadow-[0_0_18px_2px_rgba(234,179,8,0.55)]"
          aria-hidden
        />

        <h2 className="mt-9 max-w-[34ch] text-xl font-bold leading-snug tracking-tight text-[#f0ece2] sm:text-2xl">
          Fenotipare digitală dinamică și Inteligență Artificială pentru
          selecția asistată în ameliorarea plantelor
        </h2>

        <p className="mt-6 max-w-[58ch] text-[15px] font-normal leading-relaxed text-[#b9b4a8]">
          FENIA dezvoltă și validează experimental o tehnologie de fenotipare
          digitală a culturilor de câmp, care combină achiziția de imagini prin
          dronă, modele de inteligență artificială și o platformă digitală de
          interpretare. Scopul este transformarea imaginilor în indicatori
          agronomici obiectivi, care să sprijine evaluarea plantelor și procesul
          de selecție în programele de ameliorare.
        </p>

        <a
          href="/cercetare/2"
          className="mt-10 inline-block text-[14px] font-semibold tracking-wide text-[#EAB308] hover:text-[#faf7f0]"
        >
          Cercetarea nr. 2: zborul de test →
        </a>

        <p className="mt-14 text-[13px] font-normal tracking-wide text-[#8a857a]">
          Proiect în derulare · Timișoara, România
        </p>
      </div>
    </main>
  );
}
