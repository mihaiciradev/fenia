import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "FENIA · Cercetarea nr. 2: zborul de test",
  description:
    "Analiza programatică a zborului de test cu drona multispectrală: stadiul proiectului, raportul complet și comparația programelor pentru hărți.",
};

const pages = [
  {
    href: "/cercetare/2/stadiu.html",
    title: "Unde suntem",
    text: "Pe scurt: scopul, ce am reușit, ce nu și planul următor.",
  },
  {
    href: "/cercetare/2/raport.html",
    title: "Raportul complet",
    text: "Ce a făcut programul cu pozele dronei, ce a măsurat, ce nu a putut și ce e de refăcut sau de cerut.",
  },
  {
    href: "/cercetare/2/programe_cartografiere.html",
    title: "Programe pentru hărți",
    text: "DJI Terra și OpenDroneMap: ce face fiecare, cât costă și ce ne trebuie.",
  },
];

export default function Cercetare2() {
  return (
    <main className="min-h-screen bg-[#060605] px-6 py-16 sm:px-8">
      <div className="mx-auto w-full max-w-[720px]">
        <a
          href="/"
          className="text-[13px] tracking-wide text-[#8a857a] hover:text-[#faf7f0]"
        >
          ← FENIA
        </a>

        <p className="mt-10 text-[13px] font-semibold uppercase tracking-[0.14em] text-[#EAB308]">
          Cercetarea nr. 2
        </p>
        <h1 className="mt-3 text-3xl font-bold leading-tight tracking-tight text-[#faf7f0] sm:text-4xl">
          Zborul de test cu drona multispectrală
        </h1>
        <div
          className="mt-6 h-[2px] w-20 bg-[#EAB308] shadow-[0_0_18px_2px_rgba(234,179,8,0.55)]"
          aria-hidden
        />
        <p className="mt-6 max-w-[58ch] text-[15px] leading-relaxed text-[#b9b4a8]">
          Am analizat programatic, fără inteligență artificială, zborul de test
          făcut la centrul de cercetare, ca să stabilim cum trebuie zburat și
          prelucrat pentru fenotiparea pe parcele.
        </p>

        <ul className="mt-10 grid gap-3">
          {pages.map((p, i) => (
            <li key={p.href}>
              <a
                href={p.href}
                className="group flex gap-5 rounded-xl border border-[#2a2822] bg-[#0f0f0d] px-5 py-5 transition-colors hover:border-[#EAB308]/60"
              >
                <span className="mt-0.5 text-sm font-bold text-[#EAB308]">
                  2.{i + 1}
                </span>
                <span>
                  <span className="block text-lg font-semibold text-[#f0ece2] group-hover:text-[#faf7f0]">
                    {p.title}
                  </span>
                  <span className="mt-1 block text-[14px] leading-relaxed text-[#8a857a]">
                    {p.text}
                  </span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}
