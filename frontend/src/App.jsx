import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Layout } from './components/Layout';
import { Dashboard } from './pages/Dashboard';
import { AgentDetails } from './pages/AgentDetails';
import { RiskCenter } from './pages/RiskCenter';
import { Analytics } from './pages/Analytics';
import { Exports } from './pages/Exports';

function App() {
    return (
        <Router>
            <Layout>
                <Routes>
                    <Route path="/" element={<Dashboard />} />
                    <Route path="/agent/:id" element={<AgentDetails />} />
                    <Route path="/risk" element={<RiskCenter />} />
                    <Route path="/analytics" element={<Analytics />} />
                    <Route path="/exports" element={<Exports />} />
                </Routes>
            </Layout>
        </Router>
    );
}

export default App;
