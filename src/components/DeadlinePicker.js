import { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import DateTimePicker from '@react-native-community/datetimepicker';
import Ionicons from '@expo/vector-icons/Ionicons';
import { dateToText, textToDate } from '../utils/dates';
import { colors, fonts } from '../theme';

// Shown first when the task has no deadline yet: today at 23:59.
function endOfToday() {
  const date = new Date();
  date.setHours(23, 59, 0, 0);
  return date;
}

export default function DeadlinePicker({ deadline, onSelect }) {
  // '' = closed, 'date' = calendar open, 'time' = clock open
  const [open, setOpen] = useState('');

  const pickValue = (event, date) => {
    setOpen('');
    onSelect(dateToText(date));
  };

  return (
    <View style={styles.row}>
      <TouchableOpacity style={styles.box} onPress={() => setOpen('date')}>
        <Ionicons name="calendar" size={24} color={colors.primary} />
        <Text style={styles.small}>Date</Text>
        <Text style={styles.value}>{deadline ? deadline.slice(0, 10) : 'Pick a date'}</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.box} onPress={() => setOpen('time')}>
        <Ionicons name="time" size={24} color={colors.primary} />
        <Text style={styles.small}>Time</Text>
        <Text style={styles.value}>{deadline ? deadline.slice(11) : 'Pick a time'}</Text>
      </TouchableOpacity>

      {open !== '' && (
        <DateTimePicker
          value={deadline ? textToDate(deadline) : endOfToday()}
          mode={open}
          onValueChange={pickValue}
          onDismiss={() => setOpen('')}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', gap: 10 },
  box: { flex: 1, borderRadius: 18, padding: 14, backgroundColor: colors.card },
  small: { fontFamily: fonts.regular, color: colors.muted, fontSize: 12, marginTop: 6 },
  value: { fontFamily: fonts.semiBold, fontSize: 15, color: colors.text },
});
