import { useContext } from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import TaskCard from '../components/TaskCard';
import { TaskContext } from '../context/TaskContext';
import { sortByDeadline } from '../utils/tasks';
import { colors, fonts } from '../theme';

export default function TaskListScreen({ navigation }) {
  const { tasks } = useContext(TaskContext);

  // Unfinished tasks first, then finished ones. Both are sorted by deadline.
  const openTasks = sortByDeadline(tasks.filter((t) => !t.done));
  const doneTasks = sortByDeadline(tasks.filter((t) => t.done));

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <FlatList
        data={[...openTasks, ...doneTasks]}
        contentContainerStyle={{ paddingBottom: 90 }}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TaskCard task={item} onPress={() => navigation.navigate('AddEditTask', { taskId: item.id })} />
        )}
        ListEmptyComponent={<Text style={styles.empty}>No tasks yet. Tap + to add your first task.</Text>}
      />
      <TouchableOpacity style={styles.fab} onPress={() => navigation.navigate('AddEditTask')}>
        <Ionicons name="add" size={32} color="#fff" />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  empty: { fontFamily: fonts.regular, textAlign: 'center', marginTop: 40, marginHorizontal: 30, color: colors.muted },
  fab: { position: 'absolute', right: 20, bottom: 20, width: 60, height: 60, borderRadius: 20, backgroundColor: colors.primary, justifyContent: 'center', alignItems: 'center', elevation: 4 },
});