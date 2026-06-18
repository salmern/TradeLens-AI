import React, { useEffect, useState } from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, Cell } from 'recharts';
import { BarChart3, PieChart as PieIcon, TrendingUp, Zap } from 'lucide-react';
import axios from 'axios';

const API_BASE = 'http://localhost:8080/api';

export const Analytics = () => {
    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchAnalytics = async () => {
            try {
                const agentsRes = await axios.get(`${API_BASE}/agents`);
                const perfPromises = agentsRes.data.map(agent =>
                    axios.get(`${API_BASE}/agents/${agent.id}/performance`)
                );
                const perfResponses = await Promise.all(perfPromises);
                const chartData = agentsRes.data.map((agent, i) => ({
                    name: agent.name,
                    trades: perfResponses[i].data.total_trades,
                    confidence: (perfResponses[i].data.average_confidence * 100).toFixed(1),
                    ratio: (perfResponses[i].data.buy_sell_ratio * 100).toFixed(1),
                }));
                setData(chartData);
            } catch (err) {
                console.error('Failed to fetch analytics:', err);
            } finally {
                setLoading(false);
            }
        };
        fetchAnalytics();
    }, []);

    if (loading) return <div className="text-gray-400">Synthesizing network metrics...</div>;

    return (
        <div className="flex flex-col gap-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Trade Distribution Chart */}
                <div className="glass p-8 rounded-3xl border border-border">
                    <div className="flex items-center gap-3 mb-8">
                        <BarChart3 className="w-6 h-6 text-primary" />
                        <h2 className="text-xl font-bold">Trade Volume by Node</h2>
                    </div>
                    <div className="h-80">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={data}>
                                <CartesianGrid strokeDasharray="3 3" stroke="#ffffff05" vertical={false} />
                                <XAxis dataKey="name" stroke="#ffffff40" fontSize={12} tickLine={false} axisLine={false} />
                                <YAxis stroke="#ffffff40" fontSize={12} tickLine={false} axisLine={false} />
                                <Tooltip
                                    cursor={{ fill: '#ffffff05' }}
                                    contentStyle={{ background: '#0a0a0c', border: '1px solid #ffffff10', borderRadius: '16px', boxShadow: '0 10px 30px rgba(0,0,0,0.5)' }}
                                />
                                <Bar dataKey="trades" radius={[8, 8, 0, 0]}>
                                    {data.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={`hsl(${220 + index * 30}, 70%, 60%)`} />
                                    ))}
                                </Bar>
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Confidence Matrix */}
                <div className="glass p-8 rounded-3xl border border-border">
                    <div className="flex items-center gap-3 mb-8">
                        <Zap className="w-6 h-6 text-amber-500" />
                        <h2 className="text-xl font-bold">Agent Integrity Matrix</h2>
                    </div>
                    <div className="h-80">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={data}>
                                <defs>
                                    <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#a855f7" stopOpacity={0.3} />
                                        <stop offset="95%" stopColor="#a855f7" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <XAxis dataKey="name" stroke="#ffffff40" fontSize={12} tickLine={false} axisLine={false} />
                                <YAxis stroke="#ffffff40" fontSize={12} tickLine={false} axisLine={false} percent />
                                <Tooltip
                                    contentStyle={{ background: '#0a0a0c', border: '1px solid #ffffff10', borderRadius: '16px' }}
                                />
                                <Area type="monotone" dataKey="confidence" stroke="#a855f7" fillOpacity={1} fill="url(#colorValue)" strokeWidth={3} />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            </div>

            {/* Grid Status Summary */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                {data.map((item, i) => (
                    <div key={i} className="glass p-6 rounded-2xl border border-border relative overflow-hidden group">
                        <div className="absolute top-0 right-0 w-24 h-24 bg-primary/5 rounded-full -mr-12 -mt-12 group-hover:bg-primary/10 transition-all" />
                        <h4 className="text-gray-400 text-xs uppercase mb-1 tracking-widest font-bold">{item.name}</h4>
                        <div className="flex items-end gap-2">
                            <span className="text-2xl font-bold">{item.ratio}%</span>
                            <span className="text-[10px] text-primary font-bold mb-1.5 uppercase">Efficiency</span>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};
