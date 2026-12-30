import { useContext } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { TaskContext } from '../context/TaskContext';
import TimeLeft from './TimeLeft';
import { dateToText } from '../utils/dates';
import { colors, fonts, priorityColors, taskTypes } from '../theme';

export default function TaskCard({ task, onPress }) {
  const { dispatch } = useContext(TaskContext);
  const look = taskTypes[task.type];

  return (
    <TouchableOpacity onPress={onPress} style={[styles.card, task.done && styles.cardDone]}>
      <View style={[styles.iconBox, { backgroundColor: look.back }]}>
        <Ionicons name={look.icon} size={24} color={look.front} />
      </View>

      <View style={styles.middle}>
        <Text style={[styles.title, task.done && styles.titleDone]}>{task.title}</Text>
        <Text style={styles.sub}>{task.subject}, {task.type}</Text>
        <View style={styles.row}>
          <View style={[styles.dot, { backgroundColor: priorityColors[task.priority] }]} />
          <Text style={styles.sub}>{task.priority} priority</Text>
        </View>
        {task.done ? (
          <Text style={styles.time}>Completed</Text>
        ) : (
          <TimeLeft deadline={task.deadline} style={styles.time} />
        )}
      </View>

      <TouchableOpacity
        style={[styles.check, task.done && styles.checkDone]}
        onPress={() => dispatch({ type: 'TOGGLE_DONE', id: task.id, date: dateToText(new Date()) })}
      >
        {task.done && <Ionicons name="checkmark" size={20} color="#fff" />}
      </TouchableOpacity>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: { flexDirection: 'row', alignItems: 'center', backgroundColor: colors.card, padding: 14, marginVertical: 6, marginHorizontal: 16, borderRadius: 20 },
  cardDone: { opacity: 0.6 },
  iconBox: { width: 48, height: 48, borderRadius: 16, alignItems: 'center', justifyContent: 'center' },
  middle: { flex: 1, marginHorizontal: 12 },
  title: { fontFamily: fonts.semiBold, fontSize: 16, color: colors.text },
  titleDone: { textDecorationLine: 'line-through' },
  sub: { fontFamily: fonts.regular, fontSize: 13, color: colors.muted },
  row: { flexDirection: 'row', alignItems: 'center' },
  dot: { width: 8, height: 8, borderRadius: 4, marginRight: 6 },
  time: { fontFamily: fonts.semiBold, fontSize: 13, color: colors.primary, marginTop: 2 },
  check: { width: 32, height: 32, borderRadius: 16, borderWidth: 2, borderColor: colors.primary, alignItems: 'center', justifyContent: 'center' },
  checkDone: { backgroundColor: colors.primary },
});
