import { useMemo, useState } from 'react';
import Landing from '@/pages/Landing';
import PageRouter from '@/pages/PageRouter';
import AppShell, { Page } from '@/components/AppShell';
import { useLocalStorage } from '@/lib/storage';
import { demoItems } from '@/lib/demo';
import { Item } from '@/types';
import { Lang } from '@/lib/i18n';
import { LangContext, langValue } from '@/context/LangContext';
import { ItemsContext } from '@/context/ItemsContext';

type View = 'landing' | 'app';

export default function App() {
  const [view, setView] = useState<View>('landing');
  const [page, setPage] = useState<Page>('dashboard');
  const [lang, setLang] = useLocalStorage<Lang>('flippilot.lang', 'en');
  const [items, setItems, resetItems] = useLocalStorage<Item[]>(
    'flippilot.items.v1',
    useMemo(() => demoItems(), [])
  );

  const langCtx = useMemo(() => langValue(lang, setLang), [lang, setLang]);
  const itemsCtx = useMemo(() => ({ items, setItems }), [items, setItems]);

  if (view === 'landing') {
    return (
      <LangContext.Provider value={langCtx}>
        <Landing lang={lang} setLang={setLang} onEnterApp={() => setView('app')} />
      </LangContext.Provider>
    );
  }

  return (
    <LangContext.Provider value={langCtx}>
      <ItemsContext.Provider value={itemsCtx}>
        <AppShell page={page} setPage={setPage} onLogout={() => setView('landing')}>
          <PageRouter page={page} resetItems={resetItems} />
        </AppShell>
      </ItemsContext.Provider>
    </LangContext.Provider>
  );
}
