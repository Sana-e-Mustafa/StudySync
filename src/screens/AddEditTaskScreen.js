import { useContext, useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, ScrollView, StyleSheet } from 'react-native';
import { TaskContext } from '../context/TaskContext';
import Chips from '../components/Chips';
import DeadlinePicker from '../components/DeadlinePicker';
import SubjectPicker from '../components/SubjectPicker';
import { colors, fonts } from '../theme';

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
    if (title.trim() === '' || subject === '' || deadline === '') {
      setError('Please add a title, subject and deadline.');
      return;
    }

    const task = {
      id: oldTask ? oldTask.id : Date.now().toString(),
      title: title.trim(),
      subject,
      type,
      priority,
      deadline,
      done: oldTask ? oldTask.done : false,
      doneOn: oldTask ? oldTask.doneOn : '',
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
      <TextInput style={styles.input} value={title} onChangeText={setTitle} placeholder="e.g. Assignment 3" placeholderTextColor={colors.muted} />
      <Text style={styles.label}>Subject</Text>
      <SubjectPicker subject={subject} onSelect={setSubject} />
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
          <Text style={styles.delText}>Delete</Text>
        </TouchableOpacity>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  label: { fontFamily: fonts.bold, fontSize: 15, color: colors.text, marginTop: 20, marginBottom: 8 },
  input: { fontFamily: fonts.regular, fontSize: 15, color: colors.text, backgroundColor: colors.card, borderRadius: 16, paddingHorizontal: 16, paddingVertical: 13 },
  error: { fontFamily: fonts.semiBold, color: colors.overdue, marginTop: 16 },
  save: { backgroundColor: colors.primary, padding: 16, borderRadius: 18, alignItems: 'center', marginTop: 28 },
  btnText: { fontFamily: fonts.bold, fontSize: 16, color: '#fff' },
  del: { padding: 16, alignItems: 'center', marginTop: 4 },
  delText: { fontFamily: fonts.semiBold, fontSize: 15, color: colors.overdue },
});
