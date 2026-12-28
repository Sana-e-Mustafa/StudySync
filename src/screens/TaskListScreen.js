import { useContext } from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet } from 'react-native';
import TaskCard from '../components/TaskCard';
import { TaskContext } from '../context/TaskContext';

export default function TaskListScreen({ navigation }) {
  const { tasks } = useContext(TaskContext);

  return (
    <View style={{ flex: 1, backgroundColor: '#f3f4f6' }}>
      <FlatList
        data={tasks}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TaskCard task={item} onPress={() => navigation.navigate('AddEditTask', { taskId: item.id })} />
        )}
        ListEmptyComponent={<Text style={styles.empty}>No tasks yet. Tap + to add your first task.</Text>}
      />
      <TouchableOpacity style={styles.fab} onPress={() => navigation.navigate('AddEditTask')}>
        <Text style={styles.fabText}>+</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  empty: { textAlign: 'center', marginTop: 40, color: '#666' },
  fab: { position: 'absolute', right: 20, bottom: 20, width: 56, height: 56, borderRadius: 28, backgroundColor: '#4f46e5', justifyContent: 'center', alignItems: 'center', elevation: 4 },
  fabText: { color: '#fff', fontSize: 28 },
});