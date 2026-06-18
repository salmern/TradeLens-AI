import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import {
    LineChart, Line, AreaChart, Area, XAxis, YAxis, CartesianGrid,
    Tooltip, ResponsiveContainer, BarChart, Bar
} from 'recharts';
import { ShieldAlert, BarChart3, History, LineChart as ChartIcon } from 'lucide-react';

const API_BASE = 'http://localhost:8080/api';

export const AgentDetails = () => {
    const { id } = useParams();
    const [agent, setAgent] = useState(null);
    const [performance, setPerformance] = useState(null);
    const [trades, setTrades] = useState([]);
    const [alerts, setAlerts] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [agentRes, perfRes, tradesRes, alertsRes] = await Promise.all([
                    axios.get(`${API_BASE}/agents/${id}`),
                    axios.get(`${API_BASE}/agents/${id}/performance`),
                    axios.get(`${API_BASE}/agents/${id}/trades`),
                    axios.get(`${API_BASE}/agents/${id}/alerts`),
                ]);
                setAgent(agentRes.data);
                setPerformance(perfRes.data);
                setTrades(tradesRes.data);
                setAlerts(alertsRes.data);
            } catch (err) {
                console.error('Failed to fetch agent details:', err);
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, [id]);

    if (loading) return <div className="text-gray-400">Parsing agent telemetry...</div>;
    if (!agent) return <div className="text-red-500">Agent not found on the grid.</div>;

    return (
        <div className="flex flex-col gap-8">
            {/* Agent Header Card */}
            <div className="glass p-8 rounded-3xl border border-border bg-gradient-to-r from-primary/5 to-secondary/5">
                <div className="flex justify-between items-start">
                    <div>
                        <div className="flex items-center gap-3 mb-2">
                            <span className="px-3 py-1 rounded-full bg-primary/20 text-primary text-xs font-bold uppercase tracking-wider">
                                {agent.strategy_type}
                            </span>
                            <span className="text-xs text-gray-500 font-mono italic">#{agent.id}</span>
                        </div>
                        <h2 className="text-4xl font-bold mb-4">{agent.name}</h2>
                        <div className="flex gap-6">
                            <div className="flex flex-col">
                                <span className="text-xs text-gray-500 uppercase">Total Efficiency</span>
                                <span className="text-xl font-bold text-green-500">{(performance?.average_confidence * 100).toFixed(1)}%</span>
                            </div>
                            <div className="flex flex-col">
                                <span className="text-xs text-gray-500 uppercase">Active Trades</span>
                                <span className="text-xl font-bold">{performance?.total_trades}</span>
                            </div>
                            <div className="flex flex-col">
                                <span className="text-xs text-gray-500 uppercase">Risk Alerts</span>
                                <span className="text-xl font-bold text-red-500">{alerts.length}</span>
                            </div>
                        </div>
                    </div>
                    <div className="flex gap-3">
                        <button className="glass px-6 py-3 rounded-2xl font-bold text-sm glass-hover">Export CSV</button>
                        <button className="bg-primary px-6 py-3 rounded-2xl font-bold text-sm shadow-lg shadow-primary/20">Trigger Audit</button>
                    </div>
                </div>
            </div>

            {/* Main Charts Section */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Performance Graph */}
                <div className="glass p-6 rounded-2xl border border-border">
                    <div className="flex items-center gap-2 mb-6">
                        <ChartIcon className="w-5 h-5 text-primary" />
                        <h3 className="font-bold">Confidence Propagation</h3>
                    </div>
                    <div className="h-64">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={trades.slice(-20)}>
                                <defs>
                                    <linearGradient id="colorConf" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
                                        <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" />
                                <XAxis dataKey="timestamp" hide />
                                <YAxis stroke="#ffffff40" fontSize={10} domain={[0, 1]} />
                                <Tooltip
                                    contentStyle={{ background: '#1a1a2e', border: '1px solid #ffffff10', borderRadius: '12px' }}
                                />
                                <Area type="monotone" dataKey="confidence" stroke="#3b82f6" fillOpacity={1} fill="url(#colorConf)" />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Risk Alerts List */}
                <div className="glass p-6 rounded-2xl border border-border">
                    <div className="flex items-center gap-2 mb-6">
                        <ShieldAlert className="w-5 h-5 text-accent" />
                        <h3 className="font-bold">Recent Risk Anomalies</h3>
                    </div>
                    <div className="flex flex-col gap-4 max-h-64 overflow-y-auto pr-2">
                        {alerts.slice(0, 5).map((alert) => (
                            <div key={alert.id} className="p-4 rounded-xl bg-accent/5 border border-accent/20 flex gap-4">
                                <div className="w-8 h-8 rounded-lg bg-accent/20 flex items-center justify-center text-accent">
                                    <ShieldAlert className="w-4 h-4" />
                                </div>
                                <div>
                                    <p className="text-sm font-medium text-white">{alert.alert_type}</p>
                                    <p className="text-xs text-gray-400">{alert.description}</p>
                                    <p className="text-[10px] text-gray-600 mt-1">{new Date(alert.created_at).toLocaleString()}</p>
                                </div>
                            </div>
                        ))}
                        {alerts.length === 0 && <div className="text-center text-gray-500 py-8">No security breaches detected.</div>}
                    </div>
                </div>
            </div>

            {/* Trades History Table */}
            <div className="glass rounded-2xl border border-border overflow-hidden">
                <div className="p-6 border-b border-border flex items-center gap-2">
                    <History className="w-5 h-5 text-gray-400" />
                    <h3 className="font-bold">Real-time Ingestion Stream</h3>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead className="bg-white/5 text-xs text-gray-400 uppercase tracking-tighter">
                            <tr>
                                <th className="px-6 py-3">Pair</th>
                                <th className="px-6 py-3">Side</th>
                                <th className="px-6 py-3">Price</th>
                                <th className="px-6 py-3">Quantity</th>
                                <th className="px-6 py-3">Integrity</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-border">
                            {trades.slice(-10).map((trade) => (
                                <tr key={trade.id} className="hover:bg-white/5 transition-colors">
                                    <td className="px-6 py-4 font-mono text-sm">{trade.pair}</td>
                                    <td className="px-6 py-4">
                                        <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${trade.side === 'BUY' ? 'bg-green-500/20 text-green-500' : 'bg-red-500/20 text-red-500'
                                            }`}>
                                            {trade.side}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 text-sm font-mono">${trade.price}</td>
                                    <td className="px-6 py-4 text-sm font-mono">{trade.quantity}</td>
                                    <td className="px-6 py-4">
                                        <div className="w-16 h-1.5 bg-white/5 rounded-full overflow-hidden">
                                            <div
                                                className={`h-full rounded-full ${trade.confidence > 0.7 ? 'bg-green-500' : 'bg-amber-500'}`}
                                                style={{ width: `${trade.confidence * 100}%` }}
                                            />
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};
