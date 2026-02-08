import { useState, useEffect, useCallback } from 'react';

type SessionType = 'focus' | 'break';

const FOCUS_TIME = 25 * 60;
const BREAK_TIME = 5 * 60;

export const usePomodoro = () => {
    const [timeLeft, setTimeLeft] = useState(FOCUS_TIME);
    const [isActive, setIsActive] = useState(false);
    const [sessionType, setSessionType] = useState<SessionType>('focus');

    const toggleTimer = useCallback(() => setIsActive(!isActive), [isActive]);

    const resetTimer = useCallback(() => {
        setIsActive(false);
        setTimeLeft(sessionType === 'focus' ? FOCUS_TIME : BREAK_TIME);
    }, [sessionType]);

    const switchSession = useCallback((type?: SessionType) => {
        const nextSession = type ? type : (sessionType === 'focus' ? 'break' : 'focus');
        setSessionType(nextSession);
        setTimeLeft(nextSession === 'focus' ? FOCUS_TIME : BREAK_TIME);
        setIsActive(false);
    }, [sessionType]);

    useEffect(() => {
        let interval: number | undefined; // Use number for browser environment, NodeJS.Timeout for node

        if (isActive && timeLeft > 0) {
            interval = window.setInterval(() => {
                setTimeLeft((prev) => prev - 1);
            }, 1000);
        } else if (timeLeft === 0) {
            setIsActive(false);
            // Auto switch could be implemented here
        }

        return () => clearInterval(interval);
    }, [isActive, timeLeft]);

    const minutes = Math.floor(timeLeft / 60);
    const seconds = timeLeft % 60;

    return {
        minutes,
        seconds,
        isActive,
        sessionType,
        toggleTimer,
        resetTimer,
        switchSession
    };
};
