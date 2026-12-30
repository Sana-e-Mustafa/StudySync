import { useEffect, useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import startingSubjects from '../data/subjects.json';
import Chips from './Chips';
import { colors, fonts } from '../theme';

export default function SubjectPicker({ subject, onSelect }) {
  const [subjects, setSubjects] = useState(startingSubjects);
  const [newSubject, setNewSubject] = useState('');
  const [error, setError] = useState('');

  // Runs once: replace the starting list with the saved list, if there is one.
  useEffect(() => {
    const loadSubjects = async () => {
      try {
        const text = await AsyncStorage.getItem('subjects');
        if (text !== null) {
          setSubjects(JSON.parse(text));
        }
      } catch (e) {
        // The saved list could not be read, so the starting list stays.
      }
    };
    loadSubjects();
  }, []);

  const addSubject = async () => {
    const name = newSubject.trim();
    if (name === '') {
      return;
    }

    onSelect(name);
    setNewSubject('');
    if (subjects.includes(name)) {
      return;
    }

    const newList = [...subjects, name];
    setSubjects(newList);
    try {
      await AsyncStorage.setItem('subjects', JSON.stringify(newList));
      setError('');
    } catch (e) {
      setError('Could not save. Try again.');
    }
  };

  return (
    <View>
      <Chips options={subjects} selected={subject} onSelect={onSelect} />
      <View style={styles.row}>
        <TextInput style={styles.input} value={newSubject} onChangeText={setNewSubject} placeholder="Add another subject" placeholderTextColor={colors.muted} />
        <TouchableOpacity style={styles.button} onPress={addSubject}>
          <Text style={styles.buttonText}>Add</Text>
        </TouchableOpacity>
      </View>
      {error !== '' && <Text style={styles.error}>{error}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', gap: 8, marginTop: 10 },
  input: { flex: 1, fontFamily: fonts.regular, fontSize: 14, color: colors.text, backgroundColor: colors.card, borderRadius: 14, paddingHorizontal: 14, paddingVertical: 10 },
  button: { backgroundColor: colors.track, borderRadius: 14, paddingHorizontal: 18, justifyContent: 'center' },
  buttonText: { fontFamily: fonts.semiBold, fontSize: 14, color: colors.primary },
  error: { fontFamily: fonts.regular, color: colors.overdue, marginTop: 6 },
});
