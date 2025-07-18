import React from 'react';

const TeamTabs = ({ activeTab, onTabChange }) => {
  const tabs = [
    { id: 'membres', label: 'Membres' },
    { id: 'matchs', label: 'Matchs' },
    { id: 'statistique', label: 'Statistique' }
  ];

  return (
    <div className="flex border-b border-border mb-6 text-white">
      {tabs.map((tab) => (
        <button
          key={tab.id}
          onClick={() => onTabChange(tab.id)}
          className={`px-4 py-2 text-sm font-medium border-b-2 transition-colors ${
            activeTab === tab.id
              ? 'border-primary text-orange-600'
              : 'border-transparent text-muted-foreground hover:text-orange-600'
          }`}
        >
          {tab.label}
        </button>
      ))}
    </div>
  );
};

export default TeamTabs;