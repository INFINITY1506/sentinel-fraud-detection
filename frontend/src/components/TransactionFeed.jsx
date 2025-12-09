import React, { useState, useEffect } from 'react';
import {
    Shield,
    Terminal,
    CreditCard,
    Clock,
    User,
    Activity,
    Zap,
    AlertOctagon,
    CheckCircle
} from 'lucide-react';

const TransactionFeed = () => {
    // defaults: Amount 500, Age 30, Hour 14
    const [transactionId, setTransactionId] = useState('');
    const [amount, setAmount] = useState(500);
    const [hourOfDay, setHourOfDay] = useState(14);
    const [userAge, setUserAge] = useState(30);
    const [result, setResult] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    // Fake Log State
    const [logs, setLogs] = useState([
        { id: 'TX-8821', status: 'Safe', score: 0.02, time: '10:42:01' },
        { id: 'TX-9932', status: 'Fraud', score: 0.98, time: '10:45:12' },
        { id: 'TX-1123', status: 'Safe', score: 0.15, time: '11:01:33' },
    ]);

    // Simulate logs activity
    useEffect(() => {
        const interval = setInterval(() => {
            const newLog = {
                id: `TX-${Math.floor(1000 + Math.random() * 9000)}`,
                status: Math.random() > 0.9 ? 'Fraud' : 'Safe',
                score: Math.random(),
                time: new Date().toLocaleTimeString('en-US', { hour12: false })
            };
            setLogs(prev => [newLog, ...prev.slice(0, 4)]);
        }, 3000);
        return () => clearInterval(interval);
    }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError(null);
        setResult(null);

        const payload = {
            user_id: transactionId || "ANON-USER",
            amount: parseFloat(amount),
            hour_of_day: parseInt(hourOfDay),
            user_age: parseInt(userAge)
        };

        try {
            const response = await fetch('http://localhost:8000/predict', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(payload),
            });

            if (!response.ok) {
                const errorText = await response.text();
                throw new Error(`Error: ${errorText}`);
            }

            const data = await response.json();
            // Artifical delay for "Processing" feel
            await new Promise(r => setTimeout(r, 600));
            setResult(data);

            // Add to logs
            const status = data.fraud_score > 0.8 ? 'Fraud' : 'Safe';
            setLogs(prev => [{
                id: data.user_id,
                status: status,
                score: data.fraud_score,
                time: new Date().toLocaleTimeString('en-US', { hour12: false })
            }, ...prev.slice(0, 4)]);

        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    const isHighRisk = result && result.fraud_score > 0.8;
    const scorePercentage = result ? (result.fraud_score * 100).toFixed(1) : '0.0';

    return (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 h-full font-mono text-sm">

            {/* LEFT PANEL: CONTROLS */}
            <div className="bg-slate-900/50 backdrop-blur-xl border border-white/10 rounded-xl overflow-hidden shadow-2xl flex flex-col">
                {/* Header */}
                <div className="bg-white/5 p-4 border-b border-white/10 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        <Shield className="w-5 h-5 text-violet-500" />
                        <h2 className="font-bold tracking-widest text-slate-200">SENTINEL AI</h2>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-slate-500">
                        <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></div>
                        SYSTEM ONLINE
                    </div>
                </div>

                <div className="p-8 flex-1 flex flex-col justify-center">
                    <form onSubmit={handleSubmit} className="space-y-6 max-w-md mx-auto w-full">

                        {/* Transaction ID */}
                        <div className="space-y-1">
                            <label className="text-xs text-slate-400 uppercase tracking-wider">Transaction ID</label>
                            <div className="relative group">
                                <Terminal className="absolute left-3 top-3 w-4 h-4 text-slate-500 group-focus-within:text-violet-400 transition-colors" />
                                <input
                                    type="text"
                                    value={transactionId}
                                    onChange={(e) => setTransactionId(e.target.value)}
                                    className="w-full bg-slate-950 border border-slate-700 rounded p-2.5 pl-10 text-violet-100 placeholder-slate-700 focus:outline-none focus:border-violet-500 focus:shadow-[0_0_15px_rgba(139,92,246,0.2)] transition-all"
                                    placeholder="ENTER TX ID"
                                />
                            </div>
                        </div>

                        {/* Amount */}
                        <div className="space-y-1">
                            <label className="text-xs text-slate-400 uppercase tracking-wider">Amount</label>
                            <div className="relative group">
                                <CreditCard className="absolute left-3 top-3 w-4 h-4 text-slate-500 group-focus-within:text-violet-400 transition-colors" />
                                <input
                                    type="number"
                                    value={amount}
                                    onChange={(e) => setAmount(e.target.value)}
                                    className="w-full bg-slate-950 border border-slate-700 rounded p-2.5 pl-10 text-violet-100 placeholder-slate-700 focus:outline-none focus:border-violet-500 focus:shadow-[0_0_15px_rgba(139,92,246,0.2)] transition-all"
                                    placeholder="0.00"
                                />
                            </div>
                        </div>

                        {/* Hour */}
                        <div className="space-y-1">
                            <div className="flex justify-between">
                                <label className="text-xs text-slate-400 uppercase tracking-wider">Hour of Day</label>
                                <span className="text-xs text-violet-400">{hourOfDay}:00</span>
                            </div>
                            <input
                                type="range"
                                min="0"
                                max="23"
                                value={hourOfDay}
                                onChange={(e) => setHourOfDay(e.target.value)}
                                className="w-full h-1 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-violet-500"
                            />
                        </div>

                        {/* Age */}
                        <div className="space-y-1">
                            <div className="flex justify-between">
                                <label className="text-xs text-slate-400 uppercase tracking-wider">Client Age</label>
                                <span className="text-xs text-violet-400">{userAge} YRS</span>
                            </div>
                            <input
                                type="range"
                                min="18"
                                max="90"
                                value={userAge}
                                onChange={(e) => setUserAge(e.target.value)}
                                className="w-full h-1 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-violet-500"
                            />
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className={`w-full py-3 rounded font-bold tracking-widest uppercase transition-all shadow-lg ${loading
                                    ? 'bg-slate-800 text-slate-500 cursor-wait'
                                    : 'bg-gradient-to-r from-violet-600 to-indigo-600 text-white hover:shadow-[0_0_20px_rgba(139,92,246,0.4)] hover:scale-[1.01]'
                                }`}
                        >
                            {loading ? 'Initializing Scan...' : 'Initiate Analysis'}
                        </button>
                    </form>
                </div>
            </div>

            {/* RIGHT PANEL: ANALYSIS ENGINE */}
            <div className="space-y-6 flex flex-col">

                {/* Main Visualizer */}
                <div className="bg-slate-900/80 backdrop-blur-xl border border-white/10 rounded-xl flex-1 relative overflow-hidden flex flex-col items-center justify-center p-12 shadow-2xl">
                    {/* Grid bg */}
                    <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none"></div>

                    {/* Ring Visualization */}
                    <div className="relative z-10">
                        {/* Outer Glow Ring */}
                        <div className={`w-64 h-64 rounded-full border-4 flex items-center justify-center transition-all duration-700 ${!result
                                ? 'border-slate-700 shadow-[0_0_30px_rgba(255,255,255,0.05)]'
                                : isHighRisk
                                    ? 'border-red-500 shadow-[0_0_50px_rgba(239,68,68,0.4)] animate-pulse'
                                    : 'border-emerald-500 shadow-[0_0_50px_rgba(16,185,129,0.3)]'
                            }`}>
                            {/* Inner Ring */}
                            <div className={`w-56 h-56 rounded-full border border-dashed flex items-center justify-center bg-slate-950/50 backdrop-blur-sm ${!result ? 'border-slate-700' : isHighRisk ? 'border-red-500/50' : 'border-emerald-500/50'
                                }`}>
                                <div className="text-center">
                                    <div className="text-5xl font-black tracking-tighter text-white drop-shadow-lg">
                                        {result ? scorePercentage : '---'}%
                                    </div>
                                    <div className="text-xs text-slate-500 uppercase mt-2 tracking-widest">Risk Index</div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Status Text */}
                    <div className="mt-8 text-center relative z-10">
                        {!result ? (
                            <div className="flex items-center gap-2 text-slate-500 justify-center">
                                <Activity className="w-4 h-4" />
                                <span className="tracking-widest uppercase text-xs">Awaiting Input Stream</span>
                            </div>
                        ) : (
                            isHighRisk ? (
                                <div className="text-red-500 flex flex-col items-center">
                                    <AlertOctagon className="w-8 h-8 mb-2" />
                                    <span className="text-2xl font-bold tracking-widest shadow-red-500 drop-shadow-[0_0_10px_rgba(239,68,68,0.8)]">CRITICAL THREAT</span>
                                </div>
                            ) : (
                                <div className="text-emerald-400 flex flex-col items-center">
                                    <CheckCircle className="w-8 h-8 mb-2" />
                                    <span className="text-2xl font-bold tracking-widest drop-shadow-[0_0_10px_rgba(16,185,129,0.8)]">SECURE</span>
                                </div>
                            )
                        )}
                    </div>

                    {/* Metadata Footer */}
                    {result && (
                        <div className="absolute bottom-4 w-full px-8 flex justify-between text-[10px] text-slate-600 font-mono uppercase">
                            <span>Model: XGB-PRO-v1.2</span>
                            <span>Time: 0.024s</span>
                        </div>
                    )}
                </div>

                {/* Console Logs */}
                <div className="bg-black/40 backdrop-blur-md border border-white/5 rounded-xl p-4 h-48 overflow-hidden flex flex-col">
                    <div className="flex items-center gap-2 mb-3 border-b border-white/5 pb-2">
                        <Zap className="w-3 h-3 text-yellow-500" />
                        <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Live Network Activity</span>
                    </div>
                    <div className="space-y-2 overflow-y-auto font-mono text-xs flex-1">
                        {logs.map((log, i) => (
                            <div key={i} className="flex justify-between items-center text-slate-400 hover:bg-white/5 p-1 rounded transition-colors">
                                <div className="flex gap-3">
                                    <span className="text-slate-600">[{log.time}]</span>
                                    <span className={log.status === 'Fraud' ? 'text-red-400' : 'text-emerald-400'}>
                                        {log.status === 'Fraud' ? '⚠ DETECTED' : '✓ VERIFIED'}
                                    </span>
                                    <span className="text-slate-300">{log.id}</span>
                                </div>
                                <span className="text-slate-600">{(log.score * 100).toFixed(1)}%</span>
                            </div>
                        ))}
                    </div>
                </div>

            </div>

            {/* Error Overlay */}
            {error && (
                <div className="absolute inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-sm">
                    <div className="bg-red-950/50 border border-red-500 text-red-200 p-8 rounded-xl max-w-md text-center shadow-2xl shadow-red-500/20">
                        <AlertOctagon className="w-12 h-12 mx-auto mb-4 text-red-500" />
                        <h3 className="text-xl font-bold mb-2">SYSTEM FAILURE</h3>
                        <p>{error}</p>
                        <button onClick={() => setError(null)} className="mt-6 px-6 py-2 bg-red-600 hover:bg-red-500 text-white rounded uppercase tracking-widest text-sm">Dismiss</button>
                    </div>
                </div>
            )}

        </div>
    );
};

export default TransactionFeed;
