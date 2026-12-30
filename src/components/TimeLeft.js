import { useEffect, useState } from 'react';
import { Text } from 'react-native';
import { getTimeLeft, isOverdue } from '../utils/dates';
import { colors } from '../theme';

// Shows the time left for a deadline and refreshes it every minute.
export default function TimeLeft({ deadline, style }) {
  const [now, setNow] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 60000);
    return () => clearInterval(timer);
  }, []);

  return (
    <Text style={[style, isOverdue(deadline, now) && { color: colors.overdue }]}>
      {getTimeLeft(deadline, now)}
    </Text>
  );
}
