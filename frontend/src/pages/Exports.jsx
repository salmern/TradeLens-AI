import React, { useState, useEffect } from 'react';
import { FileOutput, Download, FileJson, Table as TableIcon, CheckCircle } from 'lucide-react';
import axios from 'axios';

const API_BASE = 'http://localhost:8080/api';

export const Exports = () => {
    const [agents, setAgents] = useState([]);
    const [selectedAgent, setSelectedAgent] = useState('');
    const [format, setFormat] = useState('csv');
    const [exporting, setExporting] = useState(false);
    const [success, setSuccess] = useState(false);

    useEffect(() => {
        axios.get(`${API_BASE}/agents`).then(res => setAgents(res.data));
    }, []);

    const handleExport = async () => {
        if (!selectedAgent) return;
        setExporting(true);
        setSuccess(false);

        try {
            const url = `${API_BASE}/reports/export?agent_id=${selectedAgent}&format=${format}`;
            const response = await axios.get(url, { responseType: 'blob' });

            const blob = new Blob([response.data], {
                type: format === 'csv' ? 'text/csv' : 'application/json'
            });
            const link = document.createElement('a');
            link.href = window.URL.createObjectURL(blob);
            link.download = `tradelens_report_${selectedAgent.slice(0, 8)}.${format}`;
            link.click();

            setSuccess(true);
            setTimeout(() => setSuccess(false), 3000);
        } catch (err) {
            console.error('Export failed:', err);
        } finally {
            setExporting(false);
        }
    };

    return (
        <div className="max-w-4xl mx-auto flex flex-col gap-8">
            <div className="glass p-10 rounded-3xl border border-border text-center">
                <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center text-primary mx-auto mb-6">
                    <FileOutput className="w-8 h-8" />
                </div>
                <h2 className="text-3xl font-bold mb-2 text-white">Data Extraction</h2>
                <p className="text-gray-400 mb-8">Export historical telemetry and risk logs for offline analysis.</p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left mb-8">
                    <div className="flex flex-col gap-2">
                        <label className="text-xs font-bold uppercase text-gray-500 tracking-wider">Target Node</label>
                        <select
                            className="bg-black/40 border border-white/10 rounded-xl px-4 py-3 focus:border-primary focus:outline-none"
                            value={selectedAgent}
                            onChange={(e) => setSelectedAgent(e.target.value)}
                        >
                            <option value="">Select an Agent...</option>
                            {agents.map(agent => (
                                <option key={agent.id} value={agent.id}>{agent.name}</option>
                            ))}
                        </select>
                    </div>
                    <div className="flex flex-col gap-2">
                        <label className="text-xs font-bold uppercase text-gray-500 tracking-wider">Format Protocol</label>
                        <div className="flex gap-4">
                            <button
                                onClick={() => setFormat('csv')}
                                className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl border transition-all ${format === 'csv' ? 'bg-primary/20 border-primary text-primary' : 'bg-white/5 border-white/10 text-gray-400'
                                    }`}
                            >
                                <TableIcon className="w-4 h-4" /> CSV
                            </button>
                            <button
                                onClick={() => setFormat('json')}
                                className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl border transition-all ${format === 'json' ? 'bg-primary/20 border-primary text-primary' : 'bg-white/5 border-white/10 text-gray-400'
                                    }`}
                            >
                                <FileJson className="w-4 h-4" /> JSON
                            </button>
                        </div>
                    </div>
                </div>

                <button
                    onClick={handleExport}
                    disabled={!selectedAgent || exporting}
                    className={`w-full py-4 rounded-2xl font-bold flex items-center justify-center gap-3 transition-all ${!selectedAgent || exporting
                            ? 'bg-gray-800 text-gray-500 cursor-not-allowed'
                            : 'bg-primary hover:bg-blue-600 text-white shadow-lg shadow-primary/20 hover:scale-[1.01]'
                        }`}
                >
                    {exporting ? (
                        <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    ) : success ? (
                        <CheckCircle className="w-5 h-5" />
                    ) : (
                        <Download className="w-5 h-5" />
                    )}
                    {exporting ? 'Extracting...' : success ? 'Downloaded' : 'Generate Export'}
                </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="glass p-6 rounded-2xl border border-white/5 text-left opacity-60">
                    <h4 className="font-bold text-sm mb-1 text-white">Full Grid Replay</h4>
                    <p className="text-xs text-gray-400">Extracts the entire multi-agent trade stream into a unified ledger.</p>
                </div>
                <div className="glass p-6 rounded-2xl border border-white/5 text-left opacity-60">
                    <h4 className="font-bold text-sm mb-1 text-white">Risk Audit Log</h4>
                    <p className="text-xs text-gray-400">Generates a detailed security report of all intercepted anomalies.</p>
                </div>
            </div>
        </div>
    );
};
