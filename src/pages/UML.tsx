import { useState, useEffect } from 'react';
import { UML_CATEGORIES } from '../data/umlData';
import type { UMLItem } from '../data/umlData';
import MermaidViewer from '../components/MermaidViewer';
import { Layers, Network, ChevronRight } from 'lucide-react';

const UML = () => {
  const [selectedItem, setSelectedItem] = useState<UMLItem>(UML_CATEGORIES[0].items[0]);
  const [activeTabId, setActiveTabId] = useState<string>('');

  useEffect(() => {
    if (selectedItem.tabs && selectedItem.tabs.length > 0) {
      setActiveTabId(selectedItem.tabs[0].id);
    } else {
      setActiveTabId('');
    }
  }, [selectedItem]);

  const currentChart = selectedItem.tabs 
    ? selectedItem.tabs.find(t => t.id === activeTabId)?.chart || ''
    : selectedItem.chart || '';

  return (
    <div className="h-[calc(100vh-6rem)] flex flex-col md:flex-row gap-6 animate-in fade-in duration-500">
      
      {/* Sidebar Interno */}
      <div className="w-full md:w-72 bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow border border-gray-100 flex flex-col overflow-hidden shrink-0 h-full">
        <div className="p-4 bg-gray-50 border-b border-gray-100">
          <h2 className="font-bold text-gray-800 flex items-center gap-2">
            <Network className="w-5 h-5 text-blue-600" />
            Modelado UML
          </h2>
        </div>
        
        <div className="overflow-y-auto flex-1 p-3 space-y-6">
          {UML_CATEGORIES.map((category) => (
            <div key={category.id}>
              <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2 px-3 flex items-center gap-2">
                <Layers className="w-3 h-3" />
                {category.title}
              </h3>
              <div className="space-y-1">
                {category.items.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => setSelectedItem(item)}
                    className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors flex items-center justify-between group ${
                      selectedItem.id === item.id 
                        ? 'bg-blue-50 text-blue-700 font-medium' 
                        : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                    }`}
                  >
                    {item.title}
                    <ChevronRight className={`w-4 h-4 transition-transform ${selectedItem.id === item.id ? 'text-blue-500 translate-x-1' : 'text-transparent group-hover:text-gray-300'}`} />
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Panel Principal */}
      <div className="flex-1 flex flex-col h-full min-w-0">
        
        <div className="bg-white rounded-t-xl shadow-sm border-x border-t border-gray-100 p-6 shrink-0">
          <h1 className="text-2xl font-bold text-gray-900 mb-2">{selectedItem.title}</h1>
          <p className="text-gray-700 leading-relaxed">{selectedItem.description}</p>
          
          {selectedItem.tabs && (
            <div className="flex flex-wrap gap-2 mt-6">
              {selectedItem.tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTabId(tab.id)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                    activeTabId === tab.id
                      ? 'bg-blue-600 text-white shadow-md shadow-blue-600/20'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {tab.name}
                </button>
              ))}
            </div>
          )}
        </div>
        
        <div className="flex-1 bg-white border border-gray-100 rounded-b-xl shadow-sm overflow-hidden flex flex-col min-h-0 relative">
           <MermaidViewer 
            chart={currentChart} 
            title={selectedItem.tabs ? selectedItem.tabs.find(t => t.id === activeTabId)?.name : `Diagrama: ${selectedItem.title}`}
          />
        </div>

      </div>

    </div>
  );
};

export default UML;
