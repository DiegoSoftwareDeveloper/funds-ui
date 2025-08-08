import { useState } from 'react';
import FundSubscription from './components/FundSubscription';
import CancelSubscription from './components/CancelSubscription';
import TransactionHistory from './components/TransactionHistory';
import HeaderTabs from './components/HeaderTabs';

const App = () => {
  const [activeTab, setActiveTab] = useState('suscripcion');

  return (
    <div className="min-h-screen bg-gray-50">
      <HeaderTabs activeTab={activeTab} setActiveTab={setActiveTab} />
      {activeTab === 'suscripcion' && <FundSubscription />}
      {activeTab === 'cancelacion' && <CancelSubscription />}
      {activeTab === 'historial' && <TransactionHistory />}
    </div>
  );
};

export default App;