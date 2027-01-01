import { useContext, useEffect, useState } from 'react';
import { Text, ScrollView, TouchableOpacity, View, StyleSheet } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import TaskCard from '../components/TaskCard';
import TimeLeft from '../components/TimeLeft';
import { TaskContext } from '../context/TaskContext';
import { GoalContext } from '../context/GoalContext';
import { dateToText, isOverdue } from '../utils/dates';
import { sortByDeadline, sortByUrgency } from '../utils/tasks';
import { colors, fonts, taskTypes } from '../theme';

// The big blue card for the most urgent task.
function StudyFirstCard({ task, onPress }) {
  return (
    <TouchableOpacity style={styles.hero} onPress={onPress}>
      <View style={styles.circle} />
      <Ionicons name={taskTypes[task.type].icon} size={44} color="#fff" style={styles.heroIcon} />
      <Text style={styles.heroSmall}>Study this first</Text>
      <Text style={styles.heroTitle}>{task.title}</Text>
      <Text style={styles.heroSmall}>{task.subject}</Text>
      <View style={styles.pill}>
        <TimeLeft deadline={task.deadline} style={styles.pillText} />
      </View>
    </TouchableOpacity>
  );
}

// One small coloured tile in the "Next deadlines" row.
function DeadlineTile({ task, onPress }) {
  const look = taskTypes[task.type];
  return (
    <TouchableOpacity style={[styles.tile, { backgroundColor: look.back }]} onPress={onPress}>
      <Ionicons name={look.icon} size={26} color={look.front} />
      <Text style={[styles.tileTitle, { color: look.front }]} numberOfLines={2}>{task.title}</Text>
      <TimeLeft deadline={task.deadline} style={[styles.tileTime, { color: look.front }]} />
    </TouchableOpacity>
  );
}

export default function DashboardScreen({ navigation }) {
  const { tasks } = useContext(TaskContext);
  const { goal, minutesToday } = useContext(GoalContext);
  const goalPercent = Math.min((minutesToday / goal) * 100, 100);
  const [now, setNow] = useState(new Date());

  // Scores change as time passes, so refresh them every minute.
  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 60000);
    return () => clearInterval(timer);
  }, []);

  const openTasks = tasks.filter((t) => !t.done);
  const mostUrgent = sortByUrgency(openTasks, now)[0];

  const today = dateToText(now).slice(0, 10);
  const todayTasks = sortByDeadline(openTasks.filter((t) => t.deadline.slice(0, 10) === today));
  const nextTasks = sortByDeadline(openTasks.filter((t) => !isOverdue(t.deadline, now))).slice(0, 3);

  const openForm = (task) => navigation.navigate('AddEditTask', { taskId: task.id });

  return (
    <ScrollView contentContainerStyle={styles.page}>
      {mostUrgent ? (
        <StudyFirstCard task={mostUrgent} onPress={() => openForm(mostUrgent)} />
      ) : (
        <View style={styles.hero}>
          <Text style={styles.heroTitle}>Nothing to study right now.</Text>
        </View>
      )}

      <View style={styles.headingRow}>
        <Text style={styles.heading}>Today's tasks</Text>
      </View>
      {todayTasks.map((t) => (
        <TaskCard key={t.id} task={t} onPress={() => openForm(t)} />
      ))}
      {todayTasks.length === 0 && <Text style={styles.empty}>Nothing due today</Text>}

      <View style={styles.headingRow}>
        <Text style={styles.heading}>Next deadlines</Text>
        <TouchableOpacity onPress={() => navigation.navigate('Tasks')}>
          <Text style={styles.link}>See all</Text>
        </TouchableOpacity>
      </View>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.tiles}>
        {nextTasks.map((t) => (
          <DeadlineTile key={t.id} task={t} onPress={() => openForm(t)} />
        ))}
      </ScrollView>
      {nextTasks.length === 0 && <Text style={styles.empty}>No deadlines coming up</Text>}

      <TouchableOpacity style={styles.goalCard} onPress={() => navigation.navigate('Goals')}>
        <View style={styles.goalRow}>
          <Text style={styles.heading}>Today's goal</Text>
          <Text style={styles.goalText}>{minutesToday} / {goal} min</Text>
        </View>
        <View style={styles.barBg}><View style={[styles.barFill, { width: goalPercent + '%' }]} /></View>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  page: { paddingTop: 8, paddingBottom: 24 },

  hero: { backgroundColor: colors.primary, borderRadius: 26, padding: 20, marginHorizontal: 16, overflow: 'hidden' },
  circle: { position: 'absolute', right: -40, top: -40, width: 160, height: 160, borderRadius: 80, backgroundColor: colors.primaryLight },
  heroIcon: { position: 'absolute', right: 24, top: 24 },
  heroSmall: { fontFamily: fonts.regular, fontSize: 14, color: '#fff' },
  heroTitle: { fontFamily: fonts.bold, fontSize: 24, lineHeight: 32, color: '#fff', marginTop: 20, marginRight: 70 },
  pill: { alignSelf: 'flex-start', backgroundColor: '#fff', borderRadius: 14, paddingHorizontal: 14, paddingVertical: 8, marginTop: 16 },
  pillText: { fontFamily: fonts.semiBold, fontSize: 14, color: colors.primary },

  headingRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginHorizontal: 16, marginTop: 24, marginBottom: 10 },
  heading: { fontFamily: fonts.bold, fontSize: 17, color: colors.text },
  empty: { fontFamily: fonts.regular, fontSize: 14, color: colors.muted, marginHorizontal: 16 },
  link: { fontFamily: fonts.semiBold, fontSize: 14, color: colors.primary },

  tiles: { paddingHorizontal: 16, gap: 12 },
  tile: { width: 156, minHeight: 150, borderRadius: 22, padding: 16 },
  tileTitle: { fontFamily: fonts.semiBold, fontSize: 15, lineHeight: 21, marginTop: 12, marginBottom: 4 },
  tileTime: { fontFamily: fonts.semiBold, fontSize: 12, marginTop: 'auto' },

  goalCard: { backgroundColor: colors.card, borderRadius: 22, padding: 18, marginHorizontal: 16, marginTop: 20 },
  goalRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  goalText: { fontFamily: fonts.regular, fontSize: 14, color: colors.muted },
  barBg: { height: 14, backgroundColor: colors.track, borderRadius: 7, marginTop: 12 },
  barFill: { height: 14, backgroundColor: colors.goal, borderRadius: 7 },
});
