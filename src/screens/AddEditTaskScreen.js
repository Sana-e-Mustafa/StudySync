import { useContext, useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, ScrollView, StyleSheet } from 'react-native';
import { TaskContext } from '../context/TaskContext';
import DeadlinePicker from '../components/DeadlinePicker';

const Chips = ({ options, selected, onSelect }) => (
  <View style={styles.row}>
    {options.map((o) => (
      <TouchableOpacity key={o} onPress={() => onSelect(o)} style={[styles.chip, o === selected && styles.chipOn]}>
        <Text style={o === selected && { color: '#fff' }}>{o}</Text>
      </TouchableOpacity>
    ))}
  </View>
);

export default function AddEditTaskScreen({ navigation, route }) {
  const { tasks, dispatch } = useContext(TaskContext);

  // A task id is sent when a card is tapped. The + button sends nothing.
  const taskId = route.params?.taskId;
  const oldTask = tasks.find((t) => t.id === taskId);

  const [title, setTitle] = useState(oldTask ? oldTask.title : '');
  const [subject, setSubject] = useState(oldTask ? oldTask.subject : '');
  const [type, setType] = useState(oldTask ? oldTask.type : 'assignment');
  const [priority, setPriority] = useState(oldTask ? oldTask.priority : 'medium');
  const [deadline, setDeadline] = useState(oldTask ? oldTask.deadline : '');
  const [error, setError] = useState('');

  const saveTask = () => {
    if (title.trim() === '' || subject.trim() === '' || deadline === '') {
      setError('Please fill in title, subject and deadline.');
      return;
    }

    const task = {
      id: oldTask ? oldTask.id : Date.now().toString(),
      title: title.trim(),
      subject: subject.trim(),
      type,
      priority,
      deadline: deadline,
      timeLeft: 'Due ' + deadline,
      overdue: false,
      done: oldTask ? oldTask.done : false,
    };

    dispatch({ type: oldTask ? 'UPDATE_TASK' : 'ADD_TASK', task });
    navigation.goBack();
  };

  const deleteTask = () => {
    dispatch({ type: 'DELETE_TASK', id: taskId });
    navigation.goBack();
  };

  return (
    <ScrollView contentContainerStyle={{ padding: 16 }} keyboardShouldPersistTaps="handled">
      <Text style={styles.label}>Title</Text>
      <TextInput style={styles.input} value={title} onChangeText={setTitle} placeholder="e.g. Calculus Assignment 3" />
      <Text style={styles.label}>Subject</Text>
      <TextInput style={styles.input} value={subject} onChangeText={setSubject} placeholder="e.g. Calculus" />
      <Text style={styles.label}>Type</Text>
      <Chips options={['assignment', 'quiz', 'exam', 'project']} selected={type} onSelect={setType} />
      <Text style={styles.label}>Priority</Text>
      <Chips options={['high', 'medium', 'low']} selected={priority} onSelect={setPriority} />
      <Text style={styles.label}>Deadline</Text>
      <DeadlinePicker deadline={deadline} onSelect={setDeadline} />

      {error !== '' && <Text style={styles.error}>{error}</Text>}

      <TouchableOpacity style={styles.save} onPress={saveTask}>
        <Text style={styles.btnText}>Save</Text>
      </TouchableOpacity>
      {oldTask && (
        <TouchableOpacity style={styles.del} onPress={deleteTask}>
          <Text style={styles.btnText}>Delete</Text>
        </TouchableOpacity>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  label: { fontWeight: 'bold', marginTop: 14, marginBottom: 4 },
  input: { borderWidth: 1, borderColor: '#ccc', borderRadius: 8, padding: 10, backgroundColor: '#fff' },
  row: { flexDirection: 'row', flexWrap: 'wrap' },
  chip: { borderWidth: 1, borderColor: '#4f46e5', borderRadius: 16, paddingHorizontal: 12, paddingVertical: 6, marginRight: 8, marginBottom: 6 },
  chipOn: { backgroundColor: '#4f46e5' },
  save: { backgroundColor: '#0b0935', padding: 14, borderRadius: 8, alignItems: 'center', marginTop: 24 },
  del: { backgroundColor: '#826766', padding: 14, borderRadius: 8, alignItems: 'center', marginTop: 10 },
  error: { color: 'red', marginTop: 14 },
  btnText: { color: '#fff', fontWeight: 'bold' },
});