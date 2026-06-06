import React, { useState } from 'react'
import ReviewCapture from './ReviewCapture'
import Dashboard from './Dashboard'
import LandingPage from './LandingPage'

function App() {
  const [view, setView] = useState('landing'); // 'landing', 'dashboard', or 'review'

  return (
    <div className="App min-h-screen bg-slate-50">
      {view === 'landing' && (
        <LandingPage onGetStarted={() => setView('dashboard')} />
      )}
      
      {view === 'dashboard' && (
        <Dashboard />
      )}
      
      {view === 'review' && (
        <ReviewCapture />
      )}

      {/* Demo Navigation - Fixed Bottom Left */}
      <div className="fixed bottom-4 left-4 flex gap-2 z-50">
        <button 
          onClick={() => setView('landing')}
          className={`px-2 py-1 text-[10px] rounded border transition-colors ${view === 'landing' ? 'bg-slate-900 text-white border-slate-900' : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'}`}
        >
          Landing
        </button>
        <button 
          onClick={() => setView('dashboard')}
          className={`px-2 py-1 text-[10px] rounded border transition-colors ${view === 'dashboard' ? 'bg-slate-900 text-white border-slate-900' : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'}`}
        >
          Dashboard
        </button>
        <button 
          onClick={() => setView('review')}
          className={`px-2 py-1 text-[10px] rounded border transition-colors ${view === 'review' ? 'bg-slate-900 text-white border-slate-900' : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'}`}
        >
          Review Flow
        </button>
      </div>
    </div>
  )
}

export default App
