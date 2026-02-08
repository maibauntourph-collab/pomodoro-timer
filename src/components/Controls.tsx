import React from 'react';
import { Play, Pause, RefreshCcw } from 'lucide-react';
import { Button } from './Button';

interface ControlsProps {
    isActive: boolean;
    onToggle: () => void;
    onReset: () => void;
}

export const Controls: React.FC<ControlsProps> = ({ isActive, onToggle, onReset }) => {
    return (
        <div className="flex gap-4">
            <Button
                variant={isActive ? "secondary" : "primary"}
                size="lg"
                onClick={onToggle}
                className="w-32 min-w-[140px]"
            >
                {isActive ? (
                    <><Pause className="w-5 h-5 mr-2" /> Pause</>
                ) : (
                    <><Play className="w-5 h-5 mr-2" /> Start</>
                )}
            </Button>
            <Button
                variant="ghost"
                size="lg"
                onClick={onReset}
                title="Reset Timer"
                className="px-4"
            >
                <RefreshCcw className="w-6 h-6" />
            </Button>
        </div>
    );
};
