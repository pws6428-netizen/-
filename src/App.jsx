import { useCallback, useMemo, useState } from 'react';
import { triggerGuides } from './data/triggerPoints';
import { AnatomyView } from './components/AnatomyView';
import { GuideModal } from './components/GuideModal';
import { Header } from './components/Header';
import { HomeView } from './components/HomeView';

const HOME_HEADER = {
  title: '어디가 아프신가요?',
  description: '부위별 맞춤 통증 해결사',
};

const ANATOMY_HEADER = {
  title: '상세 진단 가이드',
  description: HOME_HEADER.description,
};

export default function App() {
  const [view, setView] = useState('home');
  const [modalItem, setModalItem] = useState(null);

  const header = useMemo(
    () => (view === 'home' ? HOME_HEADER : ANATOMY_HEADER),
    [view]
  );

  const showAnatomy = useCallback(() => {
    setView('anatomy');
  }, []);

  const showHome = useCallback(() => {
    setView('home');
    setModalItem(null);
  }, []);

  const openModal = useCallback((item) => {
    setModalItem(item);
  }, []);

  const closeModal = useCallback(() => {
    setModalItem(null);
  }, []);

  return (
    <div className="bg-slate-50 font-sans min-h-screen">
      <div className="max-w-md mx-auto bg-white min-h-screen shadow-2xl flex flex-col relative overflow-hidden">
        <Header title={header.title} description={header.description} />

        {view === 'home' && <HomeView onSelectHead={showAnatomy} />}

        {view === 'anatomy' && (
          <AnatomyView guides={triggerGuides} onBack={showHome} onOpenGuide={openModal} />
        )}

        {modalItem && <GuideModal item={modalItem} onClose={closeModal} />}
      </div>
    </div>
  );
}
