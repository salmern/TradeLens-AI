import React, { useEffect, useState } from 'react';
import { ShieldAlert, AlertTriangle, CheckCircle, Search } from 'lucide-react';
import axios from 'axios';

const API_BASE = 'http://localhost:8080/api';

export const RiskCenter = () => {
  const [alerts, setAlerts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    const fetchAllAlerts = async () => {
      try {
        const agentsRes = await axios.get(`${API_BASE}/agents`);
        const alertsPromises = agentsRes.data.map(agent => 
          axios.get(`${API_BASE}/agents/${agent.id}/alerts`)
        );
        const alertsResponses = await Promise.all(alertsPromises);
        const allAlerts = alertsResponses.flatMap(res => res.data);
        setAlerts(allAlerts.sort((a, b) => new Date(b.created_at) - new Date(a.created_at)));
      } catch (err) {
        console.error('Failed to fetch risk alerts:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchAllAlerts();
  }, []);

  const filteredAlerts = alerts.filter(alert => 
    alert.alert_type.toLowerCase().includes(searchTerm.toLowerCase()) ||
    alert.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (loading) return <div className="text-gray-400">Scanning network for threats...</div>;

  return (
    <div className="flex flex-col gap-8">
      {/* Risk Overview Header */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="glass p-6 rounded-2xl border border-red-500/20 bg-red-500/5">
          <div className="flex items-center gap-3 mb-2 text-red-500">
            <ShieldAlert className="w-5 h-5" />
            <span className="font-bold">Critical Anomalies</span>
          </div>
          <p className="text-3xl font-bold">{alerts.filter(a => a.alert_type.includes('High')).length}</p>
        </div>
        <div className="glass p-6 rounded-2xl border border-amber-500/20 bg-amber-500/5">
          <div className="flex items-center gap-3 mb-2 text-amber-500">
            <AlertTriangle className="w-5 h-5" />
            <span className="font-bold">Warnings</span>
          </div>
          <p className="text-3xl font-bold">{alerts.filter(a => a.alert_type.includes('Low')).length}</p>
        </div>
        <div className="glass p-6 rounded-2xl border border-green-500/20 bg-green-500/5">
          <div className="flex items-center gap-3 mb-2 text-green-500">
            <CheckCircle className="w-5 h-5" />
            <span className="font-bold">System Integrity</span>
          </div>
          <p className="text-3xl font-bold">Stable</p>
        </div>
      </div>

      {/* Alerts Feed */}
      <div className="glass rounded-2xl border border-border overflow-hidden">
        <div className="p-6 border-b border-border flex justify-between items-center bg-white/5">
          <h2 className="text-xl font-bold flex items-center gap-2">
            <ShieldAlert className="w-6 h-6 text-red-500" />
            Active Risk Ingestion Feed
          </h2>
          <div className="relative">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
            <input 
              type="text" 
              placeholder="Filter threats..." 
              className="bg-black/20 border border-white/10 rounded-lg py-2 pl-10 pr-4 text-sm focus:outline-none focus:border-primary w-64"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>

        <div className="overflow-y-auto max-h-[600px] divide-y divide-border">
          {filteredAlerts.map((alert) => (
            <div key={alert.id} className="p-6 hover:bg-white/5 transition-all flex gap-6 items-start">
              <div className={`p-3 rounded-xl ${alert.alert_type.includes('High') ? 'bg-red-500/10 text-red-500' : 'bg-amber-500/10 text-amber-500'}`}>
                <ShieldAlert className="w-6 h-6" />
              </div>
              <div className="flex-1">
                <div className="flex justify-between items-start mb-1">
                  <h3 className="font-bold text-lg">{alert.alert_type}</h3>
                  <span className="text-xs text-gray-500 tabular-nums">
                    {new Date(alert.created_at).toLocaleString()}
                  </span>
                </div>
                <p className="text-gray-400 text-sm mb-3">{alert.description}</p>
                <div className="flex items-center gap-4">
                  <span className="text-[10px] uppercase font-bold tracking-widest text-gray-600">Affected Node: {alert.agent_id.slice(0,8)}</span>
                  <button className="text-xs text-primary font-bold hover:underline">Mark as Resolving</button>
                </div>
              </div>
            </div>
          ))}
          {filteredAlerts.length === 0 && (
            <div className="p-20 text-center text-gray-500 flex flex-col items-center gap-3">
              <CheckCircle className="w-12 h-12 text-green-500/20" />
              <p>No active threats detected in the filtered grid.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
