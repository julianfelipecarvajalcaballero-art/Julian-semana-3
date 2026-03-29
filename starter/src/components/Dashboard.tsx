import React from 'react';
import { ItemList } from './ItemList';
import { StatsCard } from './StatsCard';
import { RealTimeIndicator } from './RealTimeIndicator';

export const Dashboard: React.FC = () => {
  return (
    <div className="dashboard-container">
      <header>
        <h1>👨‍🍳 Restaurant Control Center</h1>
        <RealTimeIndicator />
      </header>
      
      <section className="stats-section">
        <StatsCard />
      </section>

      <main>
        <ItemList />
      </main>
    </div>
  );
};