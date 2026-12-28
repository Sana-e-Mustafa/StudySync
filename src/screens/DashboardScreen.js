import { useContext } from 'react';
import { Text, ScrollView, TouchableOpacity, View, StyleSheet } from 'react-native';
import TaskCard from '../components/TaskCard';
import { TaskContext } from '../context/TaskContext';

export default function DashboardScreen({ navigation }) {
  const { tasks } = useContext(TaskContext);
  const openTasks = tasks.filter((t) => !t.done);
  const openForm = (task) => navigation.navigate('AddEditTask', { taskId: task.id });

  return (
    <ScrollView style={{ flex: 1, backgroundColor: '#f3f4f6' }}>
      <Text style={styles.heading}>Study this first</Text>
      {openTasks.length > 0 ? (
        <TaskCard task={openTasks[0]} onPress={() => openForm(openTasks[0])} />
      ) : (
        <Text style={styles.small}>Nothing to study right now.</Text>
      )}

      <Text style={styles.heading}>Next deadlines</Text>
      {openTasks.slice(0, 3).map((t) => (
        <TaskCard key={t.id} task={t} onPress={() => openForm(t)} />
      ))}
      <TouchableOpacity onPress={() => navigation.navigate('Tasks')}>
        <Text style={styles.link}>See all</Text>
      </TouchableOpacity>

      <Text style={styles.heading}>Today's goal</Text>
      <TouchableOpacity onPress={() => navigation.navigate('Goals')}>
        <View style={styles.barBg}><View style={[styles.barFill, { width: '50%' }]} /></View>
        <Text style={styles.small}>60 / 120 min</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  heading: { fontSize: 18, fontWeight: 'bold', margin: 12 },
  link: { color: '#4f46e5', textAlign: 'right', marginRight: 16 },
  barBg: { height: 16, backgroundColor: '#ddd', borderRadius: 8, marginHorizontal: 12 },
  barFill: { height: 16, backgroundColor: '#4f46e5', borderRadius: 8 },
  small: { textAlign: 'center', color: '#666', marginVertical: 8 },
});