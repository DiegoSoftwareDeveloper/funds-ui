import React from 'react';

interface Props {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

const tabs = [
  { key: 'suscripcion', label: 'Suscripción', icon: (
    <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24"><path d="M12 5v14m7-7H5"/></svg>
  ) },
  { key: 'cancelacion', label: 'Cancelación', icon: (
    <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><path d="M8 12h8"/></svg>
  ) },
  { key: 'historial', label: 'Historial', icon: (
    <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24"><path d="M12 8v4l3 3"/><circle cx="12" cy="12" r="10"/></svg>
  ) },
];

const HeaderTabs: React.FC<Props> = ({ activeTab, setActiveTab }) => (
  <div className="bg-white rounded-2xl shadow-lg p-6 mb-8">
    <div className="flex flex-col items-center mb-6">
      <div className="bg-gradient-to-r from-indigo-500 to-blue-400 rounded-full p-3 mb-2">
        <svg width="32" height="32" fill="white" viewBox="0 0 24 24"><path d="M3 17l6-6 4 4 8-8"/></svg>
      </div>
      <h1 className="text-3xl font-bold text-gray-800">Control de Fondos</h1>
      <p className="text-gray-500 mt-2">Gestiona tus inversiones en fondos de manera inteligente</p>
    </div>
    <div className="flex justify-center gap-4">
      {tabs.map(tab => (
        <button
          key={tab.key}
          onClick={() => setActiveTab(tab.key)}
          className={`flex items-center gap-2 px-6 py-2 rounded-xl font-semibold shadow transition
            ${activeTab === tab.key
              ? 'bg-gradient-to-r from-green-500 to-green-400 text-white'
              : 'bg-white text-gray-700 border border-gray-200 hover:bg-gray-100'}`}
        >
          {tab.icon}
          {tab.label}
        </button>
      ))}
    </div>
  </div>
);

export default HeaderTabs;