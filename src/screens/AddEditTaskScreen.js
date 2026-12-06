import { View, Text, TextInput, TouchableOpacity, ScrollView, StyleSheet } from 'react-native';

const Chips = ({ options, selected }) => (
  <View style={styles.row}>
    {options.map((o) => (
      <View key={o} style={[styles.chip, o === selected && styles.chipOn]}>
        <Text style={o === selected && { color: '#fff' }}>{o}</Text>
      </View>
    ))}
  </View>
);

export default function AddEditTaskScreen({ navigation }) {
  return (
    <ScrollView contentContainerStyle={{ padding: 16 }}>
      <Text style={styles.label}>Title</Text>
      <TextInput style={styles.input} defaultValue="Calculus Assignment 3" />
      <Text style={styles.label}>Subject</Text>
      <TextInput style={styles.input} defaultValue="Calculus" />
      <Text style={styles.label}>Type</Text>
      <Chips options={['assignment', 'quiz', 'exam', 'project']} selected="assignment" />
      <Text style={styles.label}>Priority</Text>
      <Chips options={['high', 'medium', 'low']} selected="high" />
      <Text style={styles.label}>Deadline (YYYY-MM-DD HH:MM)</Text>
      <TextInput style={styles.input} defaultValue="2026-12-10 18:00" />

      <TouchableOpacity style={styles.save} onPress={() => navigation.goBack()}>
        <Text style={styles.btnText}>Save</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.del} onPress={() => navigation.goBack()}>
        <Text style={styles.btnText}>Delete</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  label: { fontWeight: 'bold', marginTop: 14, marginBottom: 4 },
  input: { borderWidth: 1, borderColor: '#ccc', borderRadius: 8, padding: 10, backgroundColor: '#fff' },
  row: { flexDirection: 'row', flexWrap: 'wrap' },
  chip: { borderWidth: 1, borderColor: '#4f46e5', borderRadius: 16, paddingHorizontal: 12, paddingVertical: 6, marginRight: 8, marginBottom: 6 },
  chipOn: { backgroundColor: '#4f46e5' },
  save: { backgroundColor: '#4f46e5', padding: 14, borderRadius: 8, alignItems: 'center', marginTop: 24 },
  del: { backgroundColor: '#e53935', padding: 14, borderRadius: 8, alignItems: 'center', marginTop: 10 },
  btnText: { color: '#fff', fontWeight: 'bold' },
});