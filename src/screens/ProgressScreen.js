import { useContext } from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { TaskContext } from '../context/TaskContext';
import { GoalContext } from '../context/GoalContext';
import { dateToDay, textToDate } from '../utils/dates';
import { colors, fonts } from '../theme';

const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

// Builds a list of the last 7 days, with today at the end.
function getWeek(today, tasks, days) {
  const week = [];
  for (let i = 6; i >= 0; i--) {
    const date = textToDate(today + ' 12:00');
    date.setDate(date.getDate() - i);
    const day = dateToDay(date);
    const study = days[day];

    week.push({
      day,
      name: dayNames[date.getDay()],
      tasks: tasks.filter((t) => t.done && t.doneOn && t.doneOn.slice(0, 10) === day).length,
      minutes: study ? study.minutes : 0,
      goalMet: study ? study.minutes >= study.goal : false,
    });
  }
  return week;
}

// A bar chart made only with Views. The tallest bar is 100 high.
function Bars({ title, week, field, color }) {
  const biggest = Math.max(...week.map((d) => d[field]), 1);
  return (
    <View style={styles.card}>
      <Text style={styles.title}>{title}</Text>
      <View style={styles.chart}>
        {week.map((d) => (
          <View key={d.day} style={styles.column}>
            <Text style={styles.number}>{d[field]}</Text>
            <View style={[styles.bar, { height: (d[field] / biggest) * 100, backgroundColor: color }]} />
            <Text style={styles.name}>{d.name}</Text>
          </View>
        ))}
      </View>
    </View>
  );
}

export default function ProgressScreen() {
  const { tasks } = useContext(TaskContext);
  const { days, today } = useContext(GoalContext);

  const week = getWeek(today, tasks, days);
  const goalDays = week.filter((d) => d.goalMet).length;

  return (
    <ScrollView contentContainerStyle={styles.page}>
      <View style={styles.hero}>
        <View style={styles.circle} />
        <Ionicons name="trophy" size={44} color="#fff" style={styles.heroIcon} />
        <Text style={styles.heroSmall}>Last 7 days</Text>
        <Text style={styles.heroTitle}>Goal met on {goalDays} of 7 days</Text>
      </View>

      <Bars title="Tasks completed" week={week} field="tasks" color={colors.primary} />
      <Bars title="Minutes studied" week={week} field="minutes" color={colors.goal} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  page: { padding: 16, paddingTop: 8 },

  hero: { backgroundColor: colors.primary, borderRadius: 26, padding: 20, overflow: 'hidden' },
  circle: { position: 'absolute', right: -40, top: -40, width: 160, height: 160, borderRadius: 80, backgroundColor: colors.primaryLight },
  heroIcon: { position: 'absolute', right: 24, top: 24 },
  heroSmall: { fontFamily: fonts.regular, fontSize: 14, color: '#fff' },
  heroTitle: { fontFamily: fonts.bold, fontSize: 22, lineHeight: 30, color: '#fff', marginTop: 16, marginRight: 90 },

  card: { backgroundColor: colors.card, borderRadius: 22, padding: 18, marginTop: 16 },
  title: { fontFamily: fonts.bold, fontSize: 16, color: colors.text, marginBottom: 12 },
  chart: { flexDirection: 'row', alignItems: 'flex-end', height: 155 },
  column: { flex: 1, alignItems: 'center' },
  number: { fontFamily: fonts.semiBold, fontSize: 12, color: colors.text, marginBottom: 4 },
  bar: { width: 22, borderRadius: 8 },
  name: { fontFamily: fonts.regular, fontSize: 12, color: colors.muted, marginTop: 6 },
});
