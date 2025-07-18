import React from 'react';

const CoachSection = () => {
  return (
    <div className="mb-8">
      <h3 className="text-primary text-orange-600 text-sm font-medium mb-2">Coach</h3>
      <div className="flex items-center justify-between bg-card rounded-lg p-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-primary rounded-full border border-orange-600 flex items-center justify-center">
            <span className="text-primary-foreground text-sm font-bold">ML</span>
          </div>
          <div className='text-white'>
            <p className="font-medium">Marie Leclerc</p>
            <p className="text-muted-foreground text-sm text-white/55">Contact: marie.leclerc@example.com</p>
          </div>
        </div>
        <button className="bg-orange-600 text-black/80 text-destructive-foreground px-4 py-1 rounded text-sm font-medium">
          Envoyer un message
        </button>
      </div>
    </div>
  );
};

export default CoachSection;