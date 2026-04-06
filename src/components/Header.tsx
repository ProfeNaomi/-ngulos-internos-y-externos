import { TabType } from '../App';
import { Hexagon, MousePointerClick, BookOpen } from 'lucide-react';

interface HeaderProps {
  activeTab: TabType;
  setActiveTab: (tab: TabType) => void;
}

export default function Header({ activeTab, setActiveTab }: HeaderProps) {
  return (
    <header className="bg-indigo-600 text-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="py-6 text-center md:text-left">
          <h1 className="text-2xl md:text-3xl font-bold tracking-tight">
            Polígonos regulares e irregulares, ángulos internos
          </h1>
          <p className="text-indigo-200 mt-1 text-lg font-medium">
            Profesora Naomi
          </p>
        </div>
        
        <div className="flex overflow-x-auto pb-2 md:pb-0 hide-scrollbar">
          <nav className="flex space-x-1 md:space-x-4 min-w-max" aria-label="Tabs">
            <button
              onClick={() => setActiveTab('regular')}
              className={`${
                activeTab === 'regular'
                  ? 'bg-indigo-800 text-white'
                  : 'text-indigo-100 hover:bg-indigo-700 hover:text-white'
              } flex items-center px-4 py-3 rounded-t-lg font-medium text-base transition-colors`}
            >
              <Hexagon className="w-5 h-5 mr-2" />
              Polígono Regular
            </button>
            
            <button
              onClick={() => setActiveTab('irregular')}
              className={`${
                activeTab === 'irregular'
                  ? 'bg-indigo-800 text-white'
                  : 'text-indigo-100 hover:bg-indigo-700 hover:text-white'
              } flex items-center px-4 py-3 rounded-t-lg font-medium text-base transition-colors`}
            >
              <MousePointerClick className="w-5 h-5 mr-2" />
              Polígono Irregular
            </button>
            
            <button
              onClick={() => setActiveTab('theory')}
              className={`${
                activeTab === 'theory'
                  ? 'bg-indigo-800 text-white'
                  : 'text-indigo-100 hover:bg-indigo-700 hover:text-white'
              } flex items-center px-4 py-3 rounded-t-lg font-medium text-base transition-colors`}
            >
              <BookOpen className="w-5 h-5 mr-2" />
              Teoría
            </button>
          </nav>
        </div>
      </div>
    </header>
  );
}
