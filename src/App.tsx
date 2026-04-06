import { useState } from 'react';
import Header from './components/Header';
import RegularPolygon from './components/RegularPolygon';
import IrregularPolygon from './components/IrregularPolygon';
import Theory from './components/Theory';

export type TabType = 'regular' | 'irregular' | 'theory';

export default function App() {
  const [activeTab, setActiveTab] = useState<TabType>('regular');

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans text-[15px] text-slate-800">
      <Header activeTab={activeTab} setActiveTab={setActiveTab} />
      
      <main className="flex-grow flex flex-col p-4 md:p-8 max-w-7xl mx-auto w-full">
        <div className="bg-white rounded-2xl shadow-xl border border-slate-100 flex-grow overflow-hidden flex flex-col">
          {activeTab === 'regular' && <RegularPolygon />}
          {activeTab === 'irregular' && <IrregularPolygon />}
          {activeTab === 'theory' && <Theory />}
        </div>
      </main>
    </div>
  );
}
