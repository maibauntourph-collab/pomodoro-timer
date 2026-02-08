import React from 'react';
import { motion } from 'framer-motion';

interface TimerDisplayProps {
    minutes: number;
    seconds: number;
    isBreak: boolean;
    isActive: boolean; // Add isActive prop to control pulsation
}


export const TimerDisplay: React.FC<TimerDisplayProps> = ({ minutes, seconds, isBreak, isActive }) => {
    const minStr = String(minutes).padStart(2, '0');
    const secStr = String(seconds).padStart(2, '0');

    return (
        <motion.div
            className={`relative text-[12rem] leading-none font-bold tracking-tighter tabular-nums select-none flex items-center justify-center`}
            animate={isActive ? {
                scale: [1, 1.02, 1], filter: [
                    isBreak ? "drop-shadow(0 0 20px rgba(45, 212, 191, 0.3))" : "drop-shadow(0 0 20px rgba(99, 102, 241, 0.3))",
                    isBreak ? "drop-shadow(0 0 40px rgba(45, 212, 191, 0.5))" : "drop-shadow(0 0 40px rgba(99, 102, 241, 0.5))",
                    isBreak ? "drop-shadow(0 0 20px rgba(45, 212, 191, 0.3))" : "drop-shadow(0 0 20px rgba(99, 102, 241, 0.3))"
                ]
            } : { scale: 1, filter: "drop-shadow(0 0 0px rgba(0,0,0,0))" }}
            transition={{
                scale: { repeat: Infinity, duration: 2, ease: "easeInOut" },
                filter: { repeat: Infinity, duration: 2, ease: "easeInOut" }
            }}
        >
            <div className={`flex ${isBreak ? 'text-teal-300' : 'text-indigo-300'} transition-colors duration-700`}>
                {/* Simple rendering for now to avoid layout shifts, can optimize digit animation later if needed */}
                <span>{minStr}</span>
                <span className="opacity-50 mx-2">:</span>
                <span>{secStr}</span>
            </div>
        </motion.div>
    );
};
