import { useContext } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { TaskContext } from '../context/TaskContext';

const COLORS = { high: '#e53935', medium: '#fb8c00', low: '#43a047' };

export default function TaskCard({ task, onPress }) {
  const { dispatch } = useContext(TaskContext);

  return (
    <TouchableOpacity onPress={onPress} style={[styles.card, task.done && styles.done]}>
      <View style={[styles.stripe, { backgroundColor: COLORS[task.priority] }]} />
      <View style={{ flex: 1 }}>
        <Text style={styles.title}>{task.title}</Text>
        <Text style={styles.sub}>{task.subject} · {task.type}</Text>
        <Text style={{ color: task.overdue && !task.done ? 'red' : '#444' }}>
          {task.done ? 'Completed' : task.timeLeft}
        </Text>
      </View>
      <TouchableOpacity style={styles.check} onPress={() => dispatch({ type: 'TOGGLE_DONE', id: task.id })}>
        <Text style={styles.checkText}>{task.done ? '✓' : ''}</Text>
      </TouchableOpacity>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: { flexDirection: 'row', backgroundColor: '#fff', padding: 12, marginVertical: 6, marginHorizontal: 12, borderRadius: 10, elevation: 2 },
  done: { opacity: 0.4 },
  stripe: { width: 6, borderRadius: 3, marginRight: 10 },
  check: { width: 32, height: 32, borderRadius: 16, borderWidth: 2, borderColor: '#4f46e5', alignItems: 'center', justifyContent: 'center', alignSelf: 'center', marginLeft: 10 },
  checkText: { color: '#4f46e5', fontSize: 16, fontWeight: 'bold' },
  title: { fontSize: 16, fontWeight: 'bold' },
  sub: { color: '#666', marginVertical: 2 },
});