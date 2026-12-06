import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";

const PHONE = "5521990348348";
const IG = "https://www.instagram.com/karilene_studiosemprebella/";
const F = "https://ngksyecksqqrsumcmisr.supabase.co/storage/v1/object/public/fotos/";
const WA_AGENDAR = `https://api.whatsapp.com/send?phone=${PHONE}&text=${encodeURIComponent("Olá! Quero agendar um horário.")}`;
const WA_BANNER = `https://api.whatsapp.com/send?phone=${PHONE}&text=${encodeURIComponent('Olá! Vi o banner "Fale com a gente" e quero aproveitar.')}`;
const MAPS = "https://maps.google.com/?cid=7314496173804502472";
const REVIEW = "https://search.google.com/local/writereview?placeid=ChIJM0RPWwDZmwARyD2SJoRPgmU";

const reels = [
  ["DOJgff7EQw5", "tour-9aa02ba62eebb2c7f905cb49a0137d8e.jpg", "Morena iluminada mel dourado 🍯 estou apaixonada 😍 obrigada irmã @karilene_studiosemprebella"],
  ["DcW02vUATwj", "tour-8d8907ac74b77e9b32d20312789cfd1c.jpg", "✨ Loiro dourado renovado! ✨ Um dourado iluminado, elegante e cheio de brilho para realçar ainda mais a beleza dessa loira. 💛"],
  ["Ddz0nf1MmLi", "tour-10799e8b82100f601f0fcb1a820439ab.jpg", "Amo que faço quero sempre melhor para vcs maravilhosas✨🥰🙏🔥🔥🔥🔥"],
  ["DfXI4lMgXDe", "tour-073425326594086b51aad5c80ba7d301.jpg", "Morena iluminada 🍂cabelo com coloração preta #jacarepaguá #morenailuminada #lisoperfeito #loiros"],
  ["DeVWqD5MQZN", "tour-390de180b988fad048a75da6261b17d2.jpg", "✨🤍 Loiro perfeito, iluminado e cheio de charme! ✨ Um loiro de tirar o fôlego, com brilho, elegância e acabamento impecável."],
] as const;

const cats = [
  { name: "Escovas e Alinhamentos", img: "0cdbe4f6405f9793816ceb233225748e.webp" },
  { name: "Coloração", img: "c5c510f24812edb9c47ba5e3c8309d0a.webp" },
  { name: "Morena Iluminada", img: "96dd59e0383380f87f7849add1135c19.webp" },
  { name: "Mechas", img: "84722828d5daeeb401a3e1fc051eb239.webp" },
  { name: "cortes", img: "6c8b039368c0cdc38702e46ef0c401de.webp" },
  { name: "Tratamentos Capilares", img: "6f78a50ce94ab2505510cd4ead0f75b5.webp" },
];

type P = { id: number; name: string; desc: string; price: number; img: string; cat: string };
const products: P[] = [
  ["Escova Tradicional", "A partir de", 80, "0cdbe4f6405f9793816ceb233225748e.webp", 0],
  ["Escova Progressiva", "A partir de", 250, "8aaec0e687e0a7e2c8cd2e7627f0988e.webp", 0],
  ["Botox Capilar", "A partir de", 150, "119cd8f22098ee774edb54d4bcb641a9.webp", 0],
  ["Coloração de Raiz", "Incluso Hidratação e Escova", 200, "c5c510f24812edb9c47ba5e3c8309d0a.webp", 1],
  ["Morena Iluminada", "A partir de", 500, "96dd59e0383380f87f7849add1135c19.webp", 2],
  ["Morena Iluminada", "A partir de", 500, "79767b48e2773a925415d856563d9d1a.jpg", 2],
  ["Mechas Loiras", "A partir de", 600, "84722828d5daeeb401a3e1fc051eb239.webp", 3],
  ["Loiros de Mechas", "Abertura de fundo · A partir de", 850, "75f8c84c566316c773bdbf6cd1b1ebf0.jpg", 3],
  ["Loiro de Mechas", "Abertura de Fundo · A partir de", 850, "18a87ca0a7c6d902551baee00c54d5bf.jpg", 3],
  ["Loiros de Mechas", "Abertura de fundo · A partir de", 850, "744246c87413497b3c9a7e4972643a42.jpg", 3],
  ["Corte", "", 85, "6c8b039368c0cdc38702e46ef0c401de.webp", 4],
  ["Corte + Escova", "", 150, "6ae3988379d3a1d765eb01c82f2ffec0.webp", 4],
  ["Tratamentos + Escova", "A partir de", 120, "6f78a50ce94ab2505510cd4ead0f75b5.webp", 5],
  ["Tratamentos com ozonioterapia", "A partir de", 150, "ffb151b95806778c0363fcd436c36701.webp", 5],
  ["Cronograma Capilar", "Pacote com 4 Tratamentos", 400, "12c030a3ebae1db4f6c2c94de4dfb2b0.webp", 5],
].map(([name, desc, price, img, c], id) => ({
  id, name: String(name), desc: String(desc), price: Number(price), img: F + String(img), cat: cats[Number(c)]?.name ?? "",
}));

const brl = (n: number) => n.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
const PER_PAGE = 8;

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Studio Sempre Bella — Salão de beleza em Rio de Janeiro/RJ" },
      { name: "description", content: "Corte, escova, coloração, mechas e tratamentos capilares na Taquara, RJ. Agende pelo WhatsApp." },
      { property: "og:title", content: "Studio Sempre Bella" },
      { property: "og:description", content: "Salão de beleza na Taquara, Rio de Janeiro. Agende pelo WhatsApp." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function WaIcon({ className = "size-6" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
      <path d="M17.5 14.4c-.3-.1-1.8-.9-2-1s-.5-.1-.7.1-.8 1-1 1.2-.4.2-.7.1a8.2 8.2 0 0 1-4-3.5c-.3-.5.3-.5.9-1.6.1-.2 0-.4 0-.5l-.9-2.2c-.2-.6-.5-.5-.7-.5h-.6a1.1 1.1 0 0 0-.8.4 3.4 3.4 0 0 0-1 2.5 5.9 5.9 0 0 0 1.2 3.1 13.5 13.5 0 0 0 5.2 4.6c1.9.8 2.7.9 3.6.7a3.1 3.1 0 0 0 2-1.4 2.5 2.5 0 0 0 .2-1.4c-.1-.1-.3-.2-.6-.3M12 21.8a9.8 9.8 0 0 1-5-1.4l-.4-.2-3.7 1 1-3.6-.2-.4A9.8 9.8 0 1 1 12 21.8M12 0a12 12 0 0 0-10.3 18L0 24l6.2-1.6A12 12 0 1 0 12 0" />
    </svg>
  );
}

function Index() {
  const [cat, setCat] = useState("Tudo");
  const [sort, setSort] = useState<"rel" | "asc" | "desc">("rel");
  const [q, setQ] = useState("");
  const [page, setPage] = useState(1);
  const [cart, setCart] = useState<Record<number, number>>({});
  const [popup, setPopup] = useState(true);
  const [faq, setFaq] = useState<number | null>(null);

  const list = useMemo(() => {
    let l = products.filter((p) => (cat === "Tudo" || p.cat === cat) && p.name.toLowerCase().includes(q.toLowerCase()));
    if (sort === "asc") l = [...l].sort((a, b) => a.price - b.price);
    if (sort === "desc") l = [...l].sort((a, b) => b.price - a.price);
    return l;
  }, [cat, sort, q]);
  const pages = Math.max(1, Math.ceil(list.length / PER_PAGE));
  const cur = Math.min(page, pages);
  const shown = list.slice((cur - 1) * PER_PAGE, cur * PER_PAGE);

  const items = Object.entries(cart).filter(([, n]) => n > 0);
  const count = items.reduce((s, [, n]) => s + n, 0);
  const total = items.reduce((s, [id, n]) => s + (products[Number(id)]?.price ?? 0) * n, 0);
  const orderText = items.length
    ? "Olá! Quero agendar:\n" + items.map(([id, n]) => `• ${n}x ${products[Number(id)]?.name}`).join("\n") + `\nTotal estimado: ${brl(total)}`
    : "";
  const add = (id: number, d: number) => setCart((c) => ({ ...c, [id]: Math.max(0, (c[id] ?? 0) + d) }));

  const faqs = [
    ["Quais produtos e serviços Studio Sempre Bella oferece?", "Trabalhamos com corte feminino, escova e hidratação, coloração e manicure. Chame no WhatsApp para saber valores e disponibilidade."],
    ["Como agendo um horário?", "É só tocar no botão do WhatsApp nesta página e mandar a sua mensagem. Respondemos rápido."],
    ["Por que escolher Studio Sempre Bella?", "Você agenda o seu horário direto pelo WhatsApp, sem complicação."],
  ];

  return (
    <div className="min-h-screen bg-muted/40">
      <main className="mx-auto max-w-[480px] overflow-hidden bg-background pb-40 shadow-sm">
        {/* Topo */}
        <header className="relative h-80 overflow-hidden text-center">
          <video className="absolute inset-0 size-full object-cover" src="https://ngksyecksqqrsumcmisr.supabase.co/storage/v1/object/public/videos/8cf43016794c4563d1b10048e867ae3b.mp4" autoPlay muted loop playsInline aria-hidden />
          <div className="absolute inset-0 bg-foreground/40" />
          <div className="relative flex flex-col items-center pt-8">
            <img src="/logo.webp" alt="Logo de Studio Sempre Bella" className="size-32 rounded-full border-4 border-gold bg-card object-cover shadow-xl" />
            <h1 className="mt-5 font-display text-4xl font-bold text-card">Studio Sempre Bella</h1>
            <span className="mt-3 rounded-full border border-card/40 bg-card/15 px-4 py-1.5 text-sm text-card backdrop-blur">📍 Rio de Janeiro/RJ</span>
          </div>
          <svg className="absolute bottom-0 w-full text-background" viewBox="0 0 480 30" preserveAspectRatio="none"><path fill="currentColor" d="M0 30V12C120 -4 360 -4 480 12V30Z" /></svg>
        </header>

        <div className="-mx-2 -rotate-1 overflow-hidden bg-gold py-2.5">
          <div className="flex w-max animate-marquee gap-8 whitespace-nowrap text-sm font-bold tracking-wide text-gold-dark">
            {Array.from({ length: 8 }).map((_, i) => (
              <span key={i} className="flex gap-8"><span>AGENDE SEU HORÁRIO</span>★<span>PACOTES COM DESCONTO</span>★</span>
            ))}
          </div>
        </div>

        <div className="space-y-8 px-5 pt-6">
          <a href={WA_AGENDAR} target="_blank" rel="noreferrer" className="flex items-center gap-4 rounded-2xl bg-linear-to-r from-gold to-gold-dark p-4 text-card shadow-lg transition hover:scale-[1.01]">
            <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-card/25"><WaIcon /></span>
            <span className="min-w-0 flex-1">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-card/25 px-2 py-0.5 text-xs font-bold"><span className="size-2 rounded-full bg-whatsapp" />Atendimento rápido</span>
              <strong className="block text-lg">Agendar pelo WhatsApp</strong>
              <span className="text-sm opacity-90">Escolha o dia e o horário</span>
            </span>
            <span className="text-xl">›</span>
          </a>

          {/* Instagram */}
          <section>
            <div className="mb-3 flex items-center gap-3">
              <img src="/logo.webp" alt="" className="size-11 rounded-full border-2 border-insta" />
              <div className="min-w-0 flex-1"><strong className="block">Studio Sempre Bella</strong><span className="text-sm text-muted-foreground">@karilene_studiosemprebella</span></div>
              <a href={IG} target="_blank" rel="noreferrer" className="rounded-lg bg-insta px-4 py-2 text-sm font-bold text-card">Seguir</a>
            </div>
            <div className="-mx-5 flex snap-x gap-3 overflow-x-auto px-5 pb-2">
              {reels.map(([id, img, cap]) => (
                <a key={id} href={`https://www.instagram.com/reel/${id}/`} target="_blank" rel="noreferrer" className="w-60 shrink-0 snap-start overflow-hidden rounded-xl border bg-card">
                  <div className="relative aspect-[4/5]">
                    <img src={F + img} alt={cap} loading="lazy" className="size-full object-cover" />
                    <span className="absolute inset-0 grid place-items-center"><span className="grid size-14 place-items-center rounded-full bg-foreground/50 text-2xl text-card">▶</span></span>
                  </div>
                  <div className="p-3 text-sm"><div className="mb-1 tracking-widest">♡ ◯ ➤</div><strong>karilene_studiosemprebella</strong><p className="truncate">{cap}</p></div>
                </a>
              ))}
            </div>
            <a href={IG} target="_blank" rel="noreferrer" className="mt-3 block rounded-xl border bg-card py-3 text-center font-semibold">Ver tudo no Instagram ↗</a>
          </section>

          {/* Catálogo */}
          <section>
            <h2 className="font-display text-3xl font-bold">Nosso catálogo</h2>
            <p className="mt-1 text-sm text-muted-foreground">Escolha os produtos, toque em <strong>Adicionar</strong> e envie o pedido pelo WhatsApp.</p>
            <input value={q} onChange={(e) => { setQ(e.target.value); setPage(1); }} placeholder="Buscar serviço..." className="mt-4 w-full rounded-xl border bg-card px-4 py-2.5 text-sm" />
            <div className="-mx-5 mt-4 flex gap-3 overflow-x-auto px-5 pb-2">
              {[{ name: "Tudo", img: "" }, ...cats].map((c) => (
                <button key={c.name} onClick={() => { setCat(c.name); setPage(1); }} className="flex w-20 shrink-0 flex-col items-center gap-1 text-xs">
                  <span className={`grid size-16 place-items-center overflow-hidden rounded-full border-2 bg-card ${cat === c.name ? "border-primary" : "border-transparent"}`}>
                    {c.img ? <img src={F + c.img} alt="" className="size-full object-cover" /> : <span className="font-bold">Tudo</span>}
                  </span>
                  <span className={`text-center ${cat === c.name ? "font-bold" : ""}`}>{c.name}</span>
                </button>
              ))}
            </div>
            <div className="mt-3 flex gap-2">
              {([["rel", "Relevância"], ["asc", "Menor preço"], ["desc", "Maior preço"]] as const).map(([k, l]) => (
                <button key={k} onClick={() => setSort(k)} className={`rounded-full border px-3 py-1 text-xs ${sort === k ? "border-primary bg-primary text-primary-foreground" : "bg-card"}`}>{l}</button>
              ))}
            </div>
            <p className="mt-3 text-xs text-muted-foreground">Exibindo {list.length} produtos · página {cur} de {pages}</p>
            {shown.length === 0 ? <p className="py-8 text-center text-muted-foreground">Nada encontrado. Tente outra palavra.</p> : (
              <div className="mt-3 grid grid-cols-2 gap-3">
                {shown.map((p) => (
                  <div key={p.id} className="flex flex-col overflow-hidden rounded-xl border bg-card">
                    <img src={p.img} alt={p.name} loading="lazy" className="aspect-square w-full object-cover" />
                    <div className="flex flex-1 flex-col p-3">
                      <strong className="text-sm">{p.name}</strong>
                      <span className="text-xs text-muted-foreground">{p.desc}</span>
                      <span className="mt-auto pt-2 font-bold">{brl(p.price)}</span>
                      {cart[p.id] ? (
                        <div className="mt-2 flex items-center justify-between rounded-lg border">
                          <button onClick={() => add(p.id, -1)} className="px-3 py-1.5" aria-label="Remover">−</button>
                          <span className="text-sm font-bold">{cart[p.id]}</span>
                          <button onClick={() => add(p.id, 1)} className="px-3 py-1.5" aria-label="Adicionar mais">+</button>
                        </div>
                      ) : (
                        <button onClick={() => add(p.id, 1)} className="mt-2 rounded-lg bg-primary py-2 text-sm font-bold text-primary-foreground">Adicionar</button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
            {pages > 1 && (
              <div className="mt-4 flex justify-center gap-2">
                {Array.from({ length: pages }, (_, i) => i + 1).map((n) => (
                  <button key={n} onClick={() => setPage(n)} className={`size-9 rounded-full border text-sm ${n === cur ? "bg-primary text-primary-foreground" : "bg-card"}`}>{n}</button>
                ))}
                {cur < pages && <button onClick={() => setPage(cur + 1)} className="size-9 rounded-full border bg-card" aria-label="Próxima página">›</button>}
              </div>
            )}
          </section>

          {/* Onde estamos */}
          <section className="rounded-2xl border bg-card p-5">
            <h2 className="font-display text-2xl font-bold">Onde estamos</h2>
            <p className="mt-2 text-sm">R. José de Souza Baeta, 141, Loja 6 - Taquara, Rio de Janeiro</p>
            <div className="mt-4 grid grid-cols-2 gap-2">
              <a href={MAPS} target="_blank" rel="noreferrer" className="rounded-lg bg-primary py-2.5 text-center text-sm font-bold text-primary-foreground">Como chegar</a>
              <a href={`tel:+${PHONE}`} className="rounded-lg border py-2.5 text-center text-sm font-bold">Ligar</a>
            </div>
          </section>

          <section className="rounded-2xl border bg-card p-5 text-center">
            <div className="text-2xl tracking-widest text-gold">★★★★★</div>
            <h2 className="mt-1 font-display text-2xl font-bold">Gostou do atendimento?</h2>
            <p className="mt-1 text-sm"><strong>5</strong> no Google · 6 avaliações</p>
            <p className="mt-1 text-sm text-muted-foreground">Sua avaliação no Google ajuda outras pessoas a nos encontrar.</p>
            <a href={REVIEW} target="_blank" rel="noreferrer" className="mt-4 inline-block rounded-lg bg-primary px-5 py-2.5 text-sm font-bold text-primary-foreground">Avaliar no Google</a>
          </section>

          <section>
            <h2 className="font-display text-2xl font-bold">Sobre Studio Sempre Bella</h2>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">Procurando salão de beleza em Rio de Janeiro - RJ? Fale com Studio Sempre Bella: atendimento rápido e direto pelo WhatsApp. Trabalhamos com corte feminino, escova e hidratação, coloração e manicure. Você agenda o seu horário direto pelo WhatsApp, sem complicação.</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {["Corte feminino", "Escova e hidratação", "Coloração", "Manicure"].map((t) => <span key={t} className="rounded-full border bg-card px-3 py-1 text-xs">{t}</span>)}
            </div>
          </section>

          <section>
            <h2 className="font-display text-2xl font-bold">Perguntas frequentes</h2>
            <div className="mt-3 space-y-2">
              {faqs.map(([qq, a], i) => (
                <div key={i} className="rounded-xl border bg-card">
                  <button onClick={() => setFaq(faq === i ? null : i)} className="flex w-full justify-between gap-3 p-4 text-left text-sm font-semibold">{qq}<span>{faq === i ? "−" : "+"}</span></button>
                  {faq === i && <p className="px-4 pb-4 text-sm text-muted-foreground">{a}</p>}
                </div>
              ))}
            </div>
          </section>

          <footer className="border-t pt-6 text-center text-sm">
            <img src="/logo.webp" alt="" className="mx-auto size-16 rounded-full" />
            <strong className="mt-2 block">Studio Sempre Bella</strong>
            <p className="text-muted-foreground">R. José de Souza Baeta, 141, Loja 6 - Taquara, Rio de Janeiro</p>
            <a href={`tel:+${PHONE}`} className="mt-1 block font-semibold">(21) 99034-8348</a>
            <p className="mt-1 text-xs text-muted-foreground">seg: Fechado · ter a sáb: 09:30–18:00 · dom: Fechado</p>
            <div className="mt-3 flex justify-center gap-2 text-xs">{["Pix", "Crédito", "Débito", "Dinheiro"].map((t) => <span key={t} className="rounded border px-2 py-1">{t}</span>)}</div>
            <a href={IG} target="_blank" rel="noreferrer" className="mt-3 inline-block font-semibold text-insta">Instagram</a>
            <p className="mt-6 text-xs text-muted-foreground">Feito pela BiositesAi com ♥️</p>
            <a href="https://wa.me/5567993174612" target="_blank" rel="noreferrer" className="text-xs text-muted-foreground">67993174612</a>
          </footer>
        </div>
      </main>

      {count > 0 && (
        <div className="fixed inset-x-0 bottom-4 z-30 mx-auto flex max-w-[440px] items-center gap-3 rounded-2xl bg-gold-dark p-3 pl-5 text-card shadow-2xl">
          <div className="flex-1"><strong className="block">{count} {count === 1 ? "item" : "itens"}</strong><span className="text-xs opacity-80">{brl(total)} · valores a combinar</span></div>
          <a href={`https://wa.me/${PHONE}?text=${encodeURIComponent(orderText)}`} target="_blank" rel="noreferrer" className="rounded-xl bg-whatsapp px-4 py-2.5 text-sm font-bold text-card">Enviar no WhatsApp</a>
        </div>
      )}
      {count === 0 && (
        <a href={WA_AGENDAR} target="_blank" rel="noreferrer" aria-label="Chamar no WhatsApp" className="fixed bottom-5 right-5 z-30 grid size-14 place-items-center rounded-full bg-whatsapp text-card shadow-xl"><WaIcon className="size-7" /></a>
      )}

      {popup && (
        <div className="fixed inset-0 z-40 grid place-items-center bg-foreground/60 p-6" role="dialog" aria-label="Fale com a gente">
          <div className="relative w-full max-w-sm">
            <button onClick={() => setPopup(false)} aria-label="Fechar" className="absolute -right-2 -top-2 z-10 grid size-9 place-items-center rounded-full bg-card shadow">✕</button>
            <a href={WA_BANNER} target="_blank" rel="noreferrer"><img src={F + "e40035779523bd1c67f62e3d201c60f6.jpg"} alt="Fale com a gente" className="w-full rounded-2xl shadow-2xl" /></a>
            <button onClick={() => setPopup(false)} className="mt-3 w-full text-center text-sm text-card underline">Agora não</button>
          </div>
        </div>
      )}
    </div>
  );
}
