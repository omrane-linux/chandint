import { useEffect, useState } from 'react';

function formatWardhaTime(): string {
  try {
    return new Intl.DateTimeFormat('en-IN', {
      timeZone: 'Asia/Kolkata',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    }).format(new Date());
  } catch {
    return '--:--';
  }
}

export function useWardhaTime(): string {
  const [time, setTime] = useState<string>('--:--');

  useEffect(() => {
    setTime(formatWardhaTime());
    const id = window.setInterval(() => {
      setTime(formatWardhaTime());
    }, 15000);
    return () => window.clearInterval(id);
  }, []);

  return time;
}
