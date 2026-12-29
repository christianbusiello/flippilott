import { useState } from 'react';
import { Plane, Check, Package, BarChart3, Calculator, Globe, Lock, Smartphone, ShoppingBag, Truck, Euro, ChevronRight } from 'lucide-react';
import { Lang, makeT, translations } from '@/lib/i18n';
import { Button } from '@/components/ui';

export default function Landing({ lang, setLang, onEnterApp }: { lang: Lang; setLang: (l: Lang) => void; onEnterApp: () => void }) {
  const t = makeT(lang);
  const [unavailableMsg, setUnavailableMsg] = useState<string | null>(null);

  const showUnavailable = () => {
    setUnavailableMsg(t('auth_unavailable'));
    window.clearTimeout((showUnavailable as unknown as { timer?: number }).timer);
    (showUnavailable as unknown as { timer?: number }).timer = window.setTimeout(() => setUnavailableMsg(null), 3500);
  };

  const features = [
    { icon: Package, title: t('feat_inventory_t'), desc: t('feat_inventory_d') },
    { icon: BarChart3, title: t('feat_analytics_t'), desc: t('feat_analytics_d') },
    { icon: Calculator, title: t('feat_wholesale_t'), desc: t('feat_wholesale_d') },
    { icon: Globe, title: t('feat_multi_t'), desc: t('feat_multi_d') },
  ];

  const plans = [
    {
      name: t('plan_free'),
      price: t('free_price'),
      period: '',
      features: translations[lang].free_features,
      cta: t('plan_free_cta'),
      pro: false,
    },
    {
      name: t('plan_pro'),
      price: t('pro_price'),
      period: t('per_month'),
      features: translations[lang].pro_features,
      cta: t('plan_pro_cta'),
      pro: true,
    },
  ];

  const langSwitch = (
    <div className="flex items-center gap-1 rounded-lg border border-navy-700 p-1">
      <Globe size={13} className="ml-1.5 text-navy-300" />
      {(['en', 'it'] as Lang[]).map((l) => (
        <button
          key={l}
          onClick={() => setLang(l)}
          className={`rounded px-2 py-0.5 text-xs font-semibold uppercase transition-colors ${
            lang === l ? 'bg-emerald-500 text-navy-950' : 'text-navy-300 hover:text-white'
          }`}
        >
          {l}
        </button>
      ))}
    </div>
  );

  return (
    <div className="min-h-screen bg-navy-950 text-white">
      {/* Nav */}
      <header className="sticky top-0 z-40 border-b border-navy-800/60 bg-navy-950/80 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6">
          <div className="flex items-center gap-2">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-500 text-navy-950">
              <Plane size={17} strokeWidth={2.4} />
            </span>
            <span className="text-lg font-bold tracking-tight">FlipPilot</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="flex items-center">{langSwitch}</div>
            <Button variant="ghost" onClick={showUnavailable}>{lang === 'it' ? 'Accedi' : 'Log in'}</Button>
            <Button onClick={showUnavailable}>{t('cta_start_free')}</Button>
          </div>
        </div>
      </header>
      {unavailableMsg && (
        <div className="fixed top-16 left-1/2 z-50 -translate-x-1/2 rounded-lg border border-amber-500/30 bg-amber-500/10 px-4 py-2 text-sm text-amber-300 backdrop-blur">
          {unavailableMsg}
        </div>
      )}

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute -top-40 left-1/2 h-[500px] w-[700px] -translate-x-1/2 rounded-full bg-emerald-500/10 blur-3xl" />
        <div className="relative mx-auto max-w-6xl px-4 pb-20 pt-16 text-center sm:px-6 sm:pb-28 sm:pt-24 animate-fade-in">
          <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-400">
            {t('hero_badge')}
          </span>
          <h1 className="mx-auto mt-6 max-w-3xl text-4xl font-extrabold leading-[1.1] tracking-tight sm:text-6xl">
            {t('slogan').split('. ').map((part, i) => (
              <span key={i}>{i === 1 ? <span className="text-emerald-400">{part}</span> : part}{i === 0 ? '.' : ''}</span>
            ))}
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-navy-300 sm:text-lg">{t('hero_sub')}</p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Button onClick={onEnterApp} className="w-full sm:w-auto px-6 py-3 text-base">{t('cta_start_free')}</Button>
            <Button variant="outline" onClick={() => document.getElementById('pricing')?.scrollIntoView({ behavior: 'smooth' })} className="w-full sm:w-auto px-6 py-3 text-base">
              {t('cta_see_pricing')}
            </Button>
          </div>
          <p className="mt-4 inline-flex items-center gap-1.5 text-xs text-navy-400">
            <Lock size={12} /> {t('auth_unavailable')}
          </p>
        </div>
      </section>

      {/* Marketplace strip */}
      <section className="border-y border-navy-800/60 bg-navy-900/40 py-5">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-x-10 gap-y-3 px-4 text-sm font-semibold uppercase tracking-widest text-navy-400 sm:px-6">
          <span>Vinted</span>
          <span>Depop</span>
          <span>eBay</span>
        </div>
      </section>

      {/* Features */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <div className="text-center">
          <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">{t('features_title')}</h2>
          <p className="mx-auto mt-3 max-w-xl text-sm text-navy-300 sm:text-base">{t('features_sub')}</p>
        </div>
        <div className="mt-10 grid gap-4 sm:grid-cols-2">
          {features.map(({ icon: Icon, title, desc }) => (
            <div key={title} className="group rounded-xl border border-navy-800 bg-navy-900/60 p-6 transition-colors duration-200 hover:border-emerald-500/40">
              <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-500/10 text-emerald-400 transition-colors group-hover:bg-emerald-500/20">
                <Icon size={20} />
              </span>
              <h3 className="mt-4 text-base font-semibold">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-navy-300">{desc}</p>
            </div>
          ))}
        </div>
        <div className="mt-8 flex items-center justify-center gap-2 text-xs text-navy-400">
          <Smartphone size={14} /> {lang === 'it' ? 'Ottimizzato per smartphone e desktop' : 'Optimized for smartphone and desktop'}
        </div>
      </section>

      {/* How it works */}
      <section className="border-t border-navy-800/60 bg-navy-900/30 py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="text-center">
            <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">{lang === 'it' ? 'Come funziona' : 'How it works'}</h2>
            <p className="mx-auto mt-3 max-w-xl text-sm text-navy-300 sm:text-base">
              {lang === 'it' ? 'Tre passaggi per prendere il controllo dei tuoi numeri.' : 'Three steps to take control of your numbers.'}
            </p>
          </div>
          <div className="mt-10 grid gap-4 sm:grid-cols-3">
            {[
              { icon: Truck, title: lang === 'it' ? '1. Registra i costi' : '1. Log your costs', desc: lang === 'it' ? 'Aggiungi i capi acquistati: prezzo, spese e condizioni.' : 'Add the pieces you bought: price, expenses and condition.' },
              { icon: ShoppingBag, title: lang === 'it' ? '2. Vendi e aggiorna' : '2. Sell and update', desc: lang === 'it' ? 'Passa lo stato a “venduto” quando chiudi la vendita su qualsiasi piattaforma.' : 'Switch the item to “sold” when a sale closes on any platform.' },
              { icon: Euro, title: lang === 'it' ? '3. Guarda il profitto' : '3. Watch the profit', desc: lang === 'it' ? 'Dashboard, ROI e grafiche si aggiornano automaticamente dai tuoi dati.' : 'Dashboard, ROI and charts update automatically from your data.' },
            ].map(({ icon: Icon, title, desc }) => (
              <div key={title} className="rounded-xl border border-navy-800 bg-navy-900/60 p-6 text-center transition-colors hover:border-emerald-500/40">
                <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-500/10 text-emerald-400"><Icon size={22} /></span>
                <h3 className="mt-4 text-base font-semibold">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-navy-300">{desc}</p>
              </div>
            ))}
          </div>
          <div className="mt-8 text-center">
            <Button onClick={onEnterApp} className="px-6 py-2.5">
              {lang === 'it' ? 'Prova la demo ora' : 'Try the demo now'} <ChevronRight size={16} />
            </Button>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <div className="text-center">
          <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">{t('pricing_title')}</h2>
          <p className="mx-auto mt-3 max-w-xl text-sm text-navy-300 sm:text-base">{t('pricing_sub')}</p>
        </div>
        <div className="mx-auto mt-10 grid max-w-3xl gap-5 sm:grid-cols-2 animate-fade-in">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`relative rounded-2xl border p-6 sm:p-7 ${plan.pro ? 'border-emerald-500/50 bg-gradient-to-b from-emerald-500/[0.08] to-navy-900' : 'border-navy-800 bg-navy-900/60'}`}
            >
              {plan.pro && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-emerald-500 px-3 py-0.5 text-xs font-bold text-navy-950">
                  Pro
                </span>
              )}
              <h3 className="text-sm font-semibold uppercase tracking-wide text-navy-300">{plan.name}</h3>
              <p className="mt-3">
                <span className="text-4xl font-extrabold tracking-tight">{plan.price}</span>
                <span className="text-sm text-navy-300"> {plan.period}</span>
              </p>
              <ul className="mt-6 space-y-2.5">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-start gap-2 text-sm text-navy-200">
                    <Check size={16} className="mt-0.5 shrink-0 text-emerald-400" /> {f}
                  </li>
                ))}
              </ul>
              <Button
                variant={plan.pro ? 'primary' : 'outline'}
                onClick={showUnavailable}
                className={`mt-7 w-full py-2.5 ${plan.pro ? '' : 'border-navy-600'}`}
              >
                {plan.cta}
              </Button>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-navy-800/60">
        <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
          <div className="flex flex-col items-center justify-between gap-3 sm:flex-row">
            <div className="flex items-center gap-2 text-sm font-semibold">
              <span className="flex h-6 w-6 items-center justify-center rounded-md bg-emerald-500 text-navy-950">
                <Plane size={13} strokeWidth={2.4} />
              </span>
              FlipPilot
            </div>
            <p className="text-xs text-navy-400">© 2026 FlipPilot — {t('slogan')}</p>
          </div>
          <p className="mt-4 text-center text-[11px] text-navy-500 sm:text-left">{t('footer_note')}</p>
        </div>
      </footer>
    </div>
  );
}
