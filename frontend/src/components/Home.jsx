import React, { useState, useEffect } from 'react'

const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:3000';

const Home = () => {
    const [activeTab, setActiveTab] = useState('create')
    const [url, setUrl] = useState('')
    const [loading, setLoading] = useState(false)
    const [result, setResult] = useState(null)
    const [history, setHistory] = useState([])
    const [error, setError] = useState(null)
    const [copied, setCopied] = useState(false)

    useEffect(() => {
        try {
            const h = localStorage.getItem('shortHistory')
            if (h) setHistory(JSON.parse(h))
        } catch (err) {
            console.error('Failed to load history', err)
        }
    }, [])

    // analytics tab state
    const [analyticsInput, setAnalyticsInput] = useState('')
    const [analyticsLoading, setAnalyticsLoading] = useState(false)
    const [analyticsData, setAnalyticsData] = useState(null)
    const [analyticsError, setAnalyticsError] = useState(null)

    const submit = async (e) => {
        e.preventDefault()
        setError(null)
        setResult(null)
        if (!url) return setError('Please enter a URL')
        setLoading(true)
        try {
            const res = await fetch(`${API_BASE}/url/`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ url })
            })
            const data = await res.json()
            if (!res.ok) {
                setError(data.error || JSON.stringify(data))
            } else {
                setResult(data.urlShorted)
                try {
                    const payload = {
                        shortId: data.urlShorted.shortId,
                        full: `${API_BASE}/${data.urlShorted.shortId}`,
                        original: url,
                        timestamp: new Date().toISOString()
                    }
                    const newHistory = [payload, ...history.filter(item => item.shortId !== payload.shortId)].slice(0, 3)
                    localStorage.setItem('shortHistory', JSON.stringify(newHistory))
                    setHistory(newHistory)
                    setUrl('') // Clear input after success
                } catch (err) {
                    console.error('Failed to save history', err)
                }
            }
        } catch (err) {
            setError(String(err))
        } finally {
            setLoading(false)
        }
    }

    const copyToClipboard = (text) => {
        navigator.clipboard?.writeText(text)
        setCopied(true)
        setTimeout(() => setCopied(false), 2000)
    }

    const clearHistory = () => {
        localStorage.removeItem('shortHistory')
        setHistory([])
    }

    const fetchAnalyticsData = async (id) => {
        setAnalyticsError(null)
        setAnalyticsData(null)
        setAnalyticsLoading(true)

        try {
            const res = await fetch(`${API_BASE}/url/analytics/${id}`)
            const json = await res.json()
            if (!res.ok) throw json
            setAnalyticsData(json)
        } catch (err) {
            setAnalyticsError(err?.error || String(err))
        } finally {
            setAnalyticsLoading(false)
        }
    }

    const handleAnalyticsSubmit = async (e) => {
        if (e) e.preventDefault()
        if (!analyticsInput) return setError('Please enter a shortened URL')

        let id = analyticsInput.trim()
        try {
            if (id.includes('/')) {
                const urlObj = new URL(id)
                id = urlObj.pathname.split('/').pop()
            }
        } catch { /* ignore */ }

        fetchAnalyticsData(id)
    }

    const handleViewStatsInline = (fullUrl) => {
        setActiveTab('analytics')
        setAnalyticsInput(fullUrl)

        let id = fullUrl.trim()
        try {
            if (id.includes('/')) {
                const urlObj = new URL(id)
                id = urlObj.pathname.split('/').pop()
            }
        } catch { /* ignore */ }

        fetchAnalyticsData(id)
        window.scrollTo({ top: 0, behavior: 'smooth' })
    }

    return (
        <div className="max-w-xl  mx-auto">
            <div className="mb-10 text-center">
                <h1 className="text-4xl md:text-5xl font-extrabold mb-4 tracking-tight">
                    <span className="bg-linear-to-r from-white to-white/60 bg-clip-text text-transparent">Shorten, </span>
                    <span className="bg-linear-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">Share, </span>
                    <span className="bg-linear-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">Analyze.</span>
                </h1>
                <p className="text-white/40 text-lg">Short URLs with Analytics.</p>
            </div>

            <div className="bg-white/5 gap-4 backdrop-blur-xl border border-white/10 shadow-2xl rounded-3xl p-6 transition-all duration-300 hover:border-white/20 mb-8">
                <div className="flex p-1 bg-white/5 rounded-2xl mb-8 space-x-1">
                    <button
                        onClick={() => setActiveTab('create')}
                        className={`flex-1 flex items-center justify-center space-x-2 py-2.5 text-sm font-medium rounded-xl transition-all duration-200 ${activeTab === 'create'
                            ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/20'
                            : 'text-white/40 hover:text-white/70 hover:bg-white/5'
                            }`}
                    >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" />
                        </svg>
                        <span>Create Link</span>
                    </button>
                    <button
                        onClick={() => setActiveTab('analytics')}
                        className={`flex-1 flex items-center justify-center space-x-2 py-2.5 text-sm font-medium rounded-xl transition-all duration-200 ${activeTab === 'analytics'
                            ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/20'
                            : 'text-white/40 hover:text-white/70 hover:bg-white/5'
                            }`}
                    >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                        </svg>
                        <span>Analytics</span>
                    </button>
                </div>

                {activeTab === 'create' && (
                    <div className="space-y-4">

                        <form onSubmit={submit} className="relative group">
                            <div>
                                <input
                                    value={url}
                                    onChange={(e) => setUrl(e.target.value)}
                                    placeholder="Paste your long URL here..."
                                    className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 text-white placeholder:text-white/20 focus:outline-hidden focus:border-indigo-500/50 focus:ring-4 focus:ring-indigo-500/10 transition-all"
                                />
                                <button
                                    type="submit"
                                    disabled={loading}
                                    className="absolute right-2 top-2 bottom-2 px-6 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold rounded-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-indigo-600/20 active:scale-95"
                                >
                                    {loading ? (
                                        <svg className="animate-spin h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                        </svg>
                                    ) : 'Shorten'}
                                </button>
                            </div>
                        </form>

                        {error && (
                            <div className="p-4 bg-red-500/10 border border-red-500/20 rounded-2xl text-red-400 text-sm flex items-center space-x-2 animate-in fade-in slide-in-from-top-2">
                                <svg className="w-5 h-5 shrink-0" fill="currentColor" viewBox="0 0 20 20">
                                    <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                                </svg>
                                <span>{error}</span>
                            </div>
                        )}

                        {result && (
                            <div className="p-6 bg-white/5 border border-white/10 rounded-2xl animate-in zoom-in-95 duration-300">
                                <label className="text-xs font-bold text-white/30 uppercase tracking-wider mb-2 block">Shortened URL</label>
                                <div className="flex items-center space-x-3">
                                    <div className="flex-1 bg-black/20 rounded-xl px-4 py-3 border border-white/5 truncate font-medium text-indigo-300">
                                        {`${API_BASE}/${result.shortId}`}
                                    </div>
                                    <button
                                        onClick={() => copyToClipboard(`${API_BASE}/${result.shortId}`)}
                                        className={`p-3 rounded-xl transition-all ${copied ? 'bg-green-500/20 text-green-400 border border-green-500/30' : 'bg-white/5 hover:bg-white/10 text-white border border-white/10'}`}
                                        title="Copy Link"
                                    >
                                        {copied ? (
                                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                                            </svg>
                                        ) : (
                                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m0 0h2a2 2 0 012 2v3m2 4H10m0 0l3-3m-3 3l3 3" />
                                            </svg>
                                        )}
                                    </button>
                                </div>
                                <div className="mt-4 flex gap-4">
                                    <button
                                        onClick={() => handleViewStatsInline(result.full)}
                                        className="flex-1 text-center py-2 bg-white/5 hover:bg-white/10 rounded-xl text-sm font-medium border border-white/10 transition-colors"
                                    >
                                        View Stats
                                    </button>
                                    <a
                                        href={`${API_BASE}/${result.shortId}`}
                                        target="_blank"
                                        rel="noreferrer"
                                        className="flex-1 text-center py-2 bg-indigo-600 hover:bg-indigo-500 rounded-xl text-sm font-medium transition-colors"
                                    >
                                        Open Link
                                    </a>
                                </div>
                            </div>
                        )}
                    </div>
                )}

                {activeTab === 'analytics' && (
                    <div className="space-y-6 animate-in fade-in duration-300">
                        <form onSubmit={handleAnalyticsSubmit} className="relative group">
                            <input
                                value={analyticsInput}
                                onChange={(e) => setAnalyticsInput(e.target.value)}
                                placeholder="Enter short link or ID..."
                                className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 text-white placeholder:text-white/20 focus:outline-hidden focus:border-indigo-500/50 focus:ring-4 focus:ring-indigo-500/10 transition-all"
                            />
                            <button
                                type="submit"
                                disabled={analyticsLoading}
                                className="absolute right-2 top-2 bottom-2 px-6 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold rounded-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-indigo-600/20 active:scale-95"
                            >
                                {analyticsLoading ? (
                                    <svg className="animate-spin h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                    </svg>
                                ) : 'Analyze'}
                            </button>
                        </form>

                        {analyticsError && (
                            <div className="p-4 bg-red-500/10 border border-red-500/20 rounded-2xl text-red-400 text-sm flex items-center space-x-2">
                                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                                    <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                                </svg>
                                <span>{analyticsError}</span>
                            </div>
                        )}

                        {analyticsData && (
                            <div className="space-y-6">
                                <div className="grid grid-cols-1 gap-4">
                                    <div className="bg-white/5 border border-white/10 rounded-2xl p-6 text-center">
                                        <div className="text-white/40 text-sm font-medium mb-1">Total Clicks</div>
                                        <div className="text-5xl font-black text-indigo-400">{analyticsData.totalClicks}</div>
                                    </div>
                                </div>
                                <div className="space-y-3">
                                    <h3 className="text-sm font-bold text-white/30 uppercase tracking-widest pl-2">Recent Activity</h3>
                                    <div className="space-y-2 max-h-62.5 overflow-y-auto pr-2">
                                        {analyticsData.Analytics.length === 0 ? (
                                            <div className="text-center py-8 text-white/20 italic">No activity recorded yet.</div>
                                        ) : (
                                            analyticsData.Analytics.slice().reverse().slice(0, 5).map((h, idx) => (
                                                <div key={idx} className="flex items-center justify-between p-4 bg-white/5 border border-white/10 rounded-xl">
                                                    <div className="flex items-center space-x-3">
                                                        <div className="w-2 h-2 rounded-full bg-indigo-500 shadow-[0_0_8px_rgba(99,102,241,0.5)]"></div>
                                                        <span className="text-sm text-white/70">Click detected</span>
                                                    </div>
                                                    <span className="text-xs text-white/30 font-medium">
                                                        {new Date(h.timestamp).toLocaleString([], { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })}
                                                    </span>
                                                </div>
                                            ))
                                        )}
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>
                )}

                {history.length > 0 && (
                    <div className="mt-8 space-y-4">
                        <div className="flex items-center justify-between px-2">
                            <h3 className="text-xs font-bold text-white/30 uppercase tracking-widest ">Recent History</h3>
                            <button onClick={clearHistory} className="text-[12px] px-2 py-1 text-white/20 hover:text-white/50 underline transition-colors cursor-pointer">Clear All</button>
                        </div>
                        {history.map((item) => (
                            <div key={item.shortId} className="p-4 bg-white/3 border border-white/6 rounded-2xl text-sm text-white/70 space-y-4 animate-in fade-in slide-in-from-bottom-2 duration-300">
                                <div>
                                    <div className="text-xs font-bold text-white/30 uppercase tracking-wider mb-1">Original URL</div>
                                    <div className="truncate font-medium text-indigo-300/80">{item.original}</div>
                                </div>
                                <div className="flex items-end justify-between pt-2 border-t border-white/5">
                                    <div className="overflow-hidden mr-4">
                                        <div className="text-xs font-bold text-white/30 uppercase tracking-wider mb-1">Shortened URL</div>
                                        <div className="truncate font-medium text-indigo-400">{item.full}</div>
                                    </div>
                                    <div className="flex items-center space-x-2 shrink-0">
                                        <button
                                            onClick={() => copyToClipboard(item.full)}
                                            className="px-3 py-2 bg-white/10 hover:bg-white/20 active:scale-95 transition-all rounded-lg text-xs font-semibold"
                                        >
                                            Copy
                                        </button>
                                        <button
                                            onClick={() => handleViewStatsInline(item.full)}
                                            className="p-2.5 bg-white/5 hover:bg-indigo-500/20 text-white/40 hover:text-indigo-400 rounded-xl transition-all border border-white/5 hover:border-indigo-500/30 group/btn"
                                            title="View Stats"
                                        >
                                            <svg className="w-5 h-5 group-active/btn:scale-90 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                                            </svg>
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    )

}

export default Home

