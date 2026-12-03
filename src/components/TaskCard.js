import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

const COLORS = { high: '#e53935', medium: '#fb8c00', low: '#43a047' };

export default function TaskCard({ task, onPress }) {
  return (
    <TouchableOpacity onPress={onPress} style={[styles.card, task.done && styles.done]}>
      <View style={[styles.stripe, { backgroundColor: COLORS[task.priority] }]} />
      <View style={{ flex: 1 }}>
        <Text style={styles.title}>{task.title}</Text>
        <Text style={styles.sub}>{task.subject} · {task.type}</Text>
        <Text style={{ color: task.overdue ? 'red' : '#444' }}>{task.timeLeft}</Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: { flexDirection: 'row', backgroundColor: '#fff', padding: 12, marginVertical: 6, marginHorizontal: 12, borderRadius: 10, elevation: 2 },
  done: { opacity: 0.4 },
  stripe: { width: 6, borderRadius: 3, marginRight: 10 },
  title: { fontSize: 16, fontWeight: 'bold' },
  sub: { color: '#666', marginVertical: 2 },
});