import { useContext, useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, ScrollView, StyleSheet } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { GoalContext } from '../context/GoalContext';
import { colors, fonts } from '../theme';

export default function GoalsScreen() {
  const { goal, minutesToday, addMinutes, changeGoal, saveFailed, saveGoals } = useContext(GoalContext);
  const [goalText, setGoalText] = useState(String(goal));
  const [message, setMessage] = useState('');

  const percent = Math.min((minutesToday / goal) * 100, 100);
  const goalMet = minutesToday >= goal;

  const saveGoal = () => {
    const newGoal = Number(goalText);
    if (!Number.isInteger(newGoal) || newGoal < 1 || newGoal > 1440) {
      setMessage('Please enter whole minutes, from 1 to 1440.');
      return;
    }
    changeGoal(newGoal);
    setMessage('Goal changed to ' + newGoal + ' minutes.');
  };

  return (
    <ScrollView contentContainerStyle={styles.page} keyboardShouldPersistTaps="handled">
      <View style={styles.hero}>
        <View style={styles.circle} />
        <Ionicons name={goalMet ? 'trophy' : 'flag'} size={44} color="#fff" style={styles.heroIcon} />
        <Text style={styles.heroSmall}>Studied today</Text>
        <Text style={styles.big}>{minutesToday}</Text>
        <Text style={styles.heroSmall}>of {goal} minutes</Text>
        <View style={styles.barBg}><View style={[styles.barFill, { width: percent + '%' }]} /></View>
        <Text style={styles.heroBold}>
          {goalMet ? 'Goal met. Well done!' : goal - minutesToday + ' minutes to go'}
        </Text>
      </View>

      <View style={styles.row}>
        <TouchableOpacity style={styles.addButton} onPress={() => addMinutes(30)}>
          <Text style={styles.addText}>+30 min</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.undoButton} onPress={() => addMinutes(-30)}>
          <Text style={styles.undoText}>-30 min</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.card}>
        <Text style={styles.label}>Daily goal (minutes)</Text>
        <View style={styles.row}>
          <TextInput style={styles.input} value={goalText} onChangeText={setGoalText} keyboardType="numeric" />
          <TouchableOpacity style={styles.saveButton} onPress={saveGoal}>
            <Text style={styles.saveText}>Save</Text>
          </TouchableOpacity>
        </View>
        {message !== '' && <Text style={styles.message}>{message}</Text>}
      </View>

      {saveFailed && (
        <TouchableOpacity onPress={saveGoals}>
          <Text style={styles.error}>Could not save. Try again.</Text>
        </TouchableOpacity>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  page: { padding: 16, paddingTop: 8 },

  hero: { backgroundColor: colors.primary, borderRadius: 26, padding: 20, overflow: 'hidden' },
  circle: { position: 'absolute', right: -40, top: -40, width: 160, height: 160, borderRadius: 80, backgroundColor: colors.primaryLight },
  heroIcon: { position: 'absolute', right: 24, top: 24 },
  heroSmall: { fontFamily: fonts.regular, fontSize: 14, color: '#fff' },
  heroBold: { fontFamily: fonts.semiBold, fontSize: 14, color: '#fff', marginTop: 10 },
  big: { fontFamily: fonts.bold, fontSize: 60, lineHeight: 76, color: '#fff' },
  barBg: { height: 14, backgroundColor: colors.primaryLight, borderRadius: 7, marginTop: 18 },
  barFill: { height: 14, backgroundColor: colors.goal, borderRadius: 7 },

  row: { flexDirection: 'row', gap: 10, marginTop: 14 },
  addButton: { flex: 2, backgroundColor: colors.goal, borderRadius: 18, padding: 16, alignItems: 'center' },
  addText: { fontFamily: fonts.bold, fontSize: 16, color: colors.text },
  undoButton: { flex: 1, backgroundColor: colors.track, borderRadius: 18, padding: 16, alignItems: 'center' },
  undoText: { fontFamily: fonts.semiBold, fontSize: 15, color: colors.text },

  card: { backgroundColor: colors.card, borderRadius: 22, padding: 18, marginTop: 20 },
  label: { fontFamily: fonts.bold, fontSize: 15, color: colors.text },
  input: { flex: 1, minWidth: 0, fontFamily: fonts.semiBold, fontSize: 16, color: colors.text, backgroundColor: colors.background, borderRadius: 14, paddingHorizontal: 16, paddingVertical: 12 },
  saveButton: { backgroundColor: colors.primary, borderRadius: 14, paddingHorizontal: 24, justifyContent: 'center' },
  saveText: { fontFamily: fonts.semiBold, fontSize: 15, color: '#fff' },
  message: { fontFamily: fonts.regular, fontSize: 13, color: colors.muted, marginTop: 10 },
  error: { fontFamily: fonts.semiBold, color: colors.overdue, textAlign: 'center', marginTop: 20 },
});
