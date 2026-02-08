import React from 'react';
import { Coffee, Brain } from 'lucide-react'; // We need to install lucide-react or use text

interface SessionIndicatorProps {
    isBreak: boolean;
}

export const SessionIndicator: React.FC<SessionIndicatorProps> = ({ isBreak }) => {
    return (
        <div className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold tracking-wide uppercase transition-colors duration-500 ${isBreak
            ? 'bg-teal-500/10 text-teal-400 border border-teal-500/20'
            : 'bg-indigo-500/10 text-indigo-400 border border-indigo-500/20'
            }`}>
            {isBreak ? (
                <>
                    <Coffee className="w-4 h-4" />
                    <span>Take a Break</span>
                </>
            ) : (
                <>
                    <Brain className="w-4 h-4" />
                    <span>Focus Time</span>
                </>
            )}
        </div>
    );
};
