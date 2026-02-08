import { usePomodoro } from './hooks/usePomodoro';
import { TimerDisplay } from './components/TimerDisplay';
import { Controls } from './components/Controls';
import { SessionIndicator } from './components/SessionIndicator';
import { motion } from 'framer-motion';

function App() {
  const { minutes, seconds, isActive, sessionType, toggleTimer, resetTimer, switchSession } = usePomodoro();
  const isBreak = sessionType === 'break';

  return (
    <div className={`min-h-screen flex flex-col items-center justify-center transition-colors duration-1000 overflow-hidden relative bg-slate-950 font-outfit`}>
      {/* Ambient Background Glow */}
      <div className={`absolute top-0 left-0 w-full h-full opacity-30 pointer-events-none transition-all duration-1000 bg-gradient-to-br ${isBreak ? 'from-teal-900/40 via-slate-900 to-slate-900' : 'from-indigo-900/40 via-slate-900 to-slate-900'}`} />

      {/* Animated Orbs */}
      <motion.div
        animate={{
          background: isBreak ? '#0d9488' : '#4f46e5',
          x: isBreak ? -50 : 0,
          y: isBreak ? 50 : 0,
        }}
        className="absolute w-[600px] h-[600px] rounded-full blur-[120px] opacity-20 -top-20 -left-20"
        transition={{ duration: 2, ease: "easeInOut" }}
      />
      <motion.div
        animate={{
          background: isBreak ? '#059669' : '#7c3aed',
          x: isBreak ? 50 : 0,
          y: isBreak ? -50 : 0,
        }}
        className="absolute w-[600px] h-[600px] rounded-full blur-[120px] opacity-20 bottom-0 right-0"
        transition={{ duration: 2, ease: "easeInOut" }}
      />

      <div className="z-10 flex flex-col items-center gap-12 p-8 w-full max-w-md mx-auto">
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-xl font-medium text-slate-500 tracking-[0.2em] uppercase"
        >
          Pomodoro
        </motion.h1>

        <div className="flex flex-col items-center gap-10 w-full">
          <SessionIndicator isBreak={isBreak} />

          <div className="relative">
            {/* Decorative ring */}
            <motion.div
              animate={{
                background: isBreak ? '#14b8a6' : '#6366f1',
                opacity: isActive ? 0.3 : 0.1,
                scale: isActive ? 1.1 : 1
              }}
              transition={{ duration: 1 }}
              className="absolute -inset-10 rounded-full blur-3xl opacity-20"
            />
            <TimerDisplay minutes={minutes} seconds={seconds} isBreak={isBreak} isActive={isActive} />
          </div>
        </div>

        <div className="flex flex-col items-center gap-10 w-full">
          <Controls isActive={isActive} onToggle={toggleTimer} onReset={resetTimer} />

          {/* Session Switcher Tabs */}
          <div className="flex bg-slate-900/50 p-1.5 rounded-2xl border border-slate-800/50 backdrop-blur-xl relative">
            <div className="absolute inset-0 rounded-2xl bg-white/5 pointer-events-none" />
            <button
              onClick={() => switchSession('focus')}
              className={`relative z-10 px-8 py-2.5 rounded-xl text-sm font-semibold transition-all duration-300 ${!isBreak ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-500/25' : 'text-slate-400 hover:text-slate-200 hover:bg-white/5'}`}
            >
              Focus
            </button>
            <button
              onClick={() => switchSession('break')}
              className={`relative z-10 px-8 py-2.5 rounded-xl text-sm font-semibold transition-all duration-300 ${isBreak ? 'bg-teal-600 text-white shadow-lg shadow-teal-500/25' : 'text-slate-400 hover:text-slate-200 hover:bg-white/5'}`}
            >
              Break
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
