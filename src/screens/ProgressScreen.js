import { View, Text, StyleSheet } from 'react-native';

const week = [
  { day: 'Mon', tasks: 2, minutes: 90 },
  { day: 'Tue', tasks: 1, minutes: 120 },
  { day: 'Wed', tasks: 0, minutes: 30 },
  { day: 'Thu', tasks: 3, minutes: 150 },
  { day: 'Fri', tasks: 1, minutes: 60 },
  { day: 'Sat', tasks: 0, minutes: 0 },
  { day: 'Sun', tasks: 2, minutes: 120 },
];

function Bars({ title, dataKey, max, color }) {
  return (
    <View style={{ marginBottom: 24 }}>
      <Text style={styles.title}>{title}</Text>
      <View style={styles.chart}>
        {week.map((d) => (
          <View key={d.day} style={styles.col}>
            <View style={{ width: 24, height: (d[dataKey] / max) * 100, backgroundColor: color, borderRadius: 4 }} />
            <Text style={styles.lbl}>{d.day}</Text>
          </View>
        ))}
      </View>
    </View>
  );
}

export default function ProgressScreen() {
  return (
    <View style={{ padding: 16 }}>
      <Bars title="Tasks completed" dataKey="tasks" max={3} color="#43a047" />
      <Bars title="Minutes studied" dataKey="minutes" max={150} color="#4f46e5" />
      <Text style={styles.title}>Goal met on 3 of 7 days</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  title: { fontSize: 16, fontWeight: 'bold', marginBottom: 8 },
  chart: { flexDirection: 'row', alignItems: 'flex-end', justifyContent: 'space-between', height: 120 },
  col: { alignItems: 'center' },
  lbl: { fontSize: 12, marginTop: 4 },
});