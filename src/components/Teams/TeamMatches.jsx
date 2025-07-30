import React from 'react';
import MatchSchedule from '../calendar/MatchSchedule';

const TeamMatches = () => (
  <section className="p-2 rounded-md text-gray-300">
    <h3 className="text-orange-600 font-semibold mb-4">Matchs à venir</h3>
<MatchSchedule />
  </section>
);

export default TeamMatches;
