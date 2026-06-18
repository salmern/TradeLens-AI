import React, { useEffect, useState } from 'react';
import { Activity, TrendingUp, ShieldCheck, Zap } from 'lucide-react';
import axios from 'axios';
import { Link } from 'react-router-dom';

const API_BASE = 'http://localhost:8080/api';

export const Dashboard = () => {
    const [agents, setAgents] = useState([]);
    const [loading, setLoading] = useState(true);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [newAgent, setNewAgent] = useState({ name: '', strategy_type: 'TREND_FOLLOWING' });
    const [isDeploying, setIsDeploying] = useState(false);
    const [step, setStep] = useState(0); // 0: Form, 1: Success

    const strategies = [
        {
            id: 'TREND_FOLLOWING',
            name: 'Momentum Scout',
            desc: 'Analyzes long-term trend lines to capture peak momentum.',
            risk: 'Moderate',
            focus: 'Volume'
        },
        {
            id: 'MEAN_REVERSION',
            name: 'Liquidity Hunter',
            desc: 'Detects price over-extensions and trades the reversion.',
            risk: 'Low',
            focus: 'Stability'
        },
        {
            id: 'SCALPING',
            name: 'Neural Pulse',
            desc: 'Ultra-fast execution on micro-volatility patterns.',
            risk: 'High',
            focus: 'Velocity'
        },
        {
            id: 'ARBITRAGE',
            name: 'Grid Weaver',
            desc: 'Exploits price discrepancies across multiple exchanges.',
            risk: 'Low',
            focus: 'Efficiency'
        }
    ];

    const fetchAgents = async () => {
        try {
            const res = await axios.get(`${API_BASE}/agents`);
            setAgents(res.data);
        } catch (err) {
            console.error('Failed to fetch agents:', err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchAgents();
    }, []);

    const handleDeploy = async (e) => {
        e.preventDefault();
        if (newAgent.name.length < 3) return;
        setIsDeploying(true);
        try {
            await axios.post(`${API_BASE}/agents`, newAgent);
            setStep(1); // Move to success state
            fetchAgents();
        } catch (err) {
            console.error('Deployment failed:', err);
        } finally {
            setIsDeploying(false);
        }
    };

    const closeModal = () => {
        setIsModalOpen(false);
        setStep(0);
        setNewAgent({ name: '', strategy_type: 'TREND_FOLLOWING' });
    };

    const stats = [
        { icon: Activity, label: 'Active Agents', value: agents.length, color: 'text-blue-500' },
        { icon: TrendingUp, label: 'Total Trades', value: '1.2k', color: 'text-purple-500' },
        { icon: ShieldCheck, label: 'Health Score', value: '98%', color: 'text-green-500' },
        { icon: Zap, label: 'Uptime', value: '99.9%', color: 'text-amber-500' },
    ];

    if (loading) return <div className="animate-pulse text-gray-400">Synchronizing neural link...</div>;

    return (
        <div className="flex flex-col gap-8">
            {/* Modal */}
            {isModalOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-md">
                    <div className="glass w-full max-w-2xl p-8 rounded-3xl border border-white/10 shadow-2xl animate-in fade-in zoom-in duration-300">
                        {step === 0 ? (
                            <>
                                <div className="mb-8 text-center md:text-left">
                                    <h2 className="text-3xl font-bold mb-2">Initialize New Node</h2>
                                    <p className="text-gray-400 text-sm">Configure your agent's identity and logic protocol on the grid.</p>
                                </div>
                                <form onSubmit={handleDeploy} className="flex flex-col gap-8">
                                    <div className="flex flex-col gap-3">
                                        <div className="flex justify-between items-end px-1">
                                            <label className="text-xs font-bold text-gray-500 uppercase tracking-widest">Metadata Name</label>
                                            <span className={`text-[10px] font-mono ${newAgent.name.length < 3 ? 'text-amber-500' : 'text-green-500'}`}>
                                                {newAgent.name.length > 0 ? `@${newAgent.name.toLowerCase().replace(/\s+/g, '-')}` : 'Awaiting entry...'}
                                            </span>
                                        </div>
                                        <input
                                            required
                                            type="text"
                                            className="bg-white/5 border border-white/10 rounded-2xl px-5 py-4 focus:border-primary focus:ring-4 focus:ring-primary/10 focus:outline-none text-lg text-white transition-all"
                                            placeholder="e.g. Orion-Sentinel"
                                            value={newAgent.name}
                                            onChange={(e) => setNewAgent({ ...newAgent, name: e.target.value })}
                                        />
                                    </div>

                                    <div className="flex flex-col gap-3">
                                        <label className="text-xs font-bold text-gray-500 uppercase tracking-widest">Logic Protocol Selection</label>
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                            {strategies.map((s) => (
                                                <div
                                                    key={s.id}
                                                    onClick={() => setNewAgent({ ...newAgent, strategy_type: s.id })}
                                                    className={`p-4 rounded-2xl border cursor-pointer transition-all ${newAgent.strategy_type === s.id
                                                            ? 'bg-primary/20 border-primary shadow-lg shadow-primary/10'
                                                            : 'bg-white/5 border-white/10 hover:border-white/20'
                                                        }`}
                                                >
                                                    <div className="flex justify-between items-start mb-2">
                                                        <h3 className="font-bold text-white">{s.name}</h3>
                                                        <span className={`text-[10px] px-2 py-0.5 rounded-full uppercase font-bold ${s.risk === 'Low' ? 'bg-green-500/20 text-green-500' :
                                                                s.risk === 'Moderate' ? 'bg-amber-500/20 text-amber-500' : 'bg-red-500/20 text-red-500'
                                                            }`}>
                                                            {s.risk}
                                                        </span>
                                                    </div>
                                                    <p className="text-xs text-gray-400 leading-relaxed mb-3">{s.desc}</p>
                                                    <div className="flex items-center gap-2 text-[10px] text-gray-500 font-bold uppercase tracking-tighter">
                                                        <Zap className="w-3 h-3 text-primary" />
                                                        Focus: {s.focus}
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    </div>

                                    <div className="flex gap-4 pt-4">
                                        <button
                                            type="button"
                                            onClick={closeModal}
                                            className="flex-1 py-4 px-6 rounded-2xl border border-white/10 hover:bg-white/5 text-gray-300 font-bold transition-all"
                                        >
                                            Cancel
                                        </button>
                                        <button
                                            type="submit"
                                            disabled={isDeploying || newAgent.name.length < 3}
                                            className="flex-[2] py-4 px-6 rounded-2xl bg-primary hover:bg-blue-600 font-bold shadow-xl shadow-primary/20 transition-all disabled:opacity-50 disabled:cursor-not-allowed group"
                                        >
                                            <div className="flex items-center justify-center gap-2">
                                                {isDeploying ? (
                                                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                                                ) : (
                                                    <Zap className="w-5 h-5 group-hover:scale-110 transition-transform" />
                                                )}
                                                <span>{isDeploying ? 'Syncing Node...' : 'Initialize Node'}</span>
                                            </div>
                                        </button>
                                    </div>
                                </form>
                            </>
                        ) : (
                            <div className="text-center py-8 animate-in slide-in-from-bottom-4 duration-500">
                                <div className="mx-auto w-20 h-20 bg-green-500/20 text-green-500 rounded-full flex items-center justify-center mb-6">
                                    <ShieldCheck className="w-10 h-10" />
                                </div>
                                <h2 className="text-3xl font-bold mb-3">Sync Successful</h2>
                                <p className="text-gray-400 mb-10 max-w-sm mx-auto">
                                    Agent <span className="text-white font-mono">@{newAgent.name.toLowerCase()}</span> has been authorized and joined the neural lattice.
                                </p>
                                <button
                                    onClick={closeModal}
                                    className="w-full py-4 px-8 rounded-2xl bg-white text-black font-bold hover:bg-gray-200 transition-all shadow-lg"
                                >
                                    Access Command Center
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            )}

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                {stats.map((stat) => (
                    <div key={stat.label} className="glass p-6 rounded-2xl flex items-center gap-4 border border-border shadow-sm">
                        <div className={`p-3 rounded-xl bg-white/5 ${stat.color}`}>
                            <stat.icon className="w-6 h-6" />
                        </div>
                        <div>
                            <p className="text-sm text-gray-400">{stat.label}</p>
                            <p className="text-2xl font-bold">{stat.value}</p>
                        </div>
                    </div>
                ))}
            </div>

            {/* Agents Table/Grid */}
            <div className="glass rounded-2xl border border-border overflow-hidden">
                <div className="p-6 border-b border-border flex justify-between items-center">
                    <h2 className="text-xl font-bold">Monitored Agents</h2>
                    <button
                        onClick={() => setIsModalOpen(true)}
                        className="bg-primary hover:bg-blue-600 px-4 py-2 rounded-xl text-sm font-bold transition-all"
                    >
                        Deploy New Agent
                    </button>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead className="bg-white/5 text-xs uppercase tracking-wider text-gray-400">
                            <tr>
                                <th className="px-6 py-4">Agent Name</th>
                                <th className="px-6 py-4">Strategy Type</th>
                                <th className="px-6 py-4">Status</th>
                                <th className="px-6 py-4">Created At</th>
                                <th className="px-6 py-4 text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-border">
                            {agents.map((agent) => (
                                <tr key={agent.id} className="hover:bg-white/5 transition-colors group">
                                    <td className="px-6 py-4">
                                        <div className="font-medium text-white group-hover:text-primary transition-colors">{agent.name}</div>
                                        <div className="text-xs text-gray-500 font-mono truncate w-32">{agent.id}</div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <span className="px-2 py-1 rounded-md bg-white/5 border border-white/10 text-xs text-gray-300">
                                            {agent.strategy_type}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-2">
                                            <div className="w-1.5 h-1.5 rounded-full bg-green-500" />
                                            <span className="text-sm">Active</span>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 text-sm text-gray-400">
                                        {new Date(agent.created_at).toLocaleDateString()}
                                    </td>
                                    <td className="px-6 py-4 text-right">
                                        <Link
                                            to={`/agent/${agent.id}`}
                                            className="text-primary hover:text-white text-sm font-medium transition-colors"
                                        >
                                            View Intelligence
                                        </Link>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                    {agents.length === 0 && (
                        <div className="p-12 text-center text-gray-500">
                            No agents detected on the grid.
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};
