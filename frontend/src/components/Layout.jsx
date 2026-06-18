import React from 'react';
import { Activity, LayoutDashboard, ShieldAlert, BarChart3, FileOutput } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

export const Layout = ({ children }) => {
    const location = useLocation();

    const navItems = [
        { icon: LayoutDashboard, label: 'Dashboard', path: '/' },
        { icon: ShieldAlert, label: 'Risk Center', path: '/risk' },
        { icon: BarChart3, label: 'Analytics', path: '/analytics' },
        { icon: FileOutput, label: 'Exports', path: '/exports' },
    ];

    return (
        <div className="min-h-screen bg-gradient-premium text-white flex">
            {/* Sidebar */}
            <aside className="w-64 glass border-r border-border p-6 flex flex-col gap-8">
                <div className="flex items-center gap-3 px-2">
                    <Activity className="w-8 h-8 text-primary" />
                    <span className="text-xl font-bold tracking-tight">TradeLens <span className="text-primary">AI</span></span>
                </div>

                <nav className="flex flex-col gap-2">
                    {navItems.map((item) => (
                        <Link
                            key={item.path}
                            to={item.path}
                            className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${location.pathname === item.path
                                    ? 'bg-primary/20 text-primary border border-primary/20 shadow-[0_0_20px_rgba(59,130,246,0.15)]'
                                    : 'text-gray-400 hover:bg-white/5 hover:text-white'
                                }`}
                        >
                            <item.icon className="w-5 h-5" />
                            <span className="font-medium">{item.label}</span>
                        </Link>
                    ))}
                </nav>

                <div className="mt-auto p-4 rounded-2xl bg-gradient-to-br from-primary/10 to-secondary/10 border border-white/5">
                    <p className="text-xs text-gray-400 mb-1">System Status</p>
                    <div className="flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                        <span className="text-sm font-medium">Node Operational</span>
                    </div>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 p-8 overflow-y-auto">
                <header className="flex justify-between items-center mb-8">
                    <div>
                        <h1 className="text-3xl font-bold text-white mb-2">
                            {navItems.find(i => i.path === location.pathname)?.label || 'Monitoring Agent'}
                        </h1>
                        <p className="text-gray-400">Autonomous Trading Intelligence Layer</p>
                    </div>
                    <div className="flex items-center gap-4">
                        <button className="glass px-4 py-2 rounded-xl text-sm font-medium glass-hover">
                            System Logs
                        </button>
                        <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-primary to-secondary p-[1px]">
                            <div className="w-full h-full rounded-full bg-[#0a0a0c] flex items-center justify-center font-bold text-xs">
                                OP
                            </div>
                        </div>
                    </div>
                </header>
                {children}
            </main>
        </div>
    );
};
