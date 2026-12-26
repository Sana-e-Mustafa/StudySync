import { View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native';

export default function GoalsScreen() {
  return (
    <View style={{ padding: 16 }}>
      <Text style={styles.big}>60 / 120 min</Text>
      <View style={styles.barBg}><View style={[styles.barFill, { width: '50%' }]} /></View>

      <TouchableOpacity style={styles.btn}>
        <Text style={{ color: '#fff', fontWeight: 'bold' }}>+30 min</Text>
      </TouchableOpacity>

      <Text style={{ marginTop: 24, fontWeight: 'bold' }}>Change daily goal (minutes)</Text>
      <TextInput style={styles.input} keyboardType="numeric" defaultValue="120" />
    </View>
  );
}

const styles = StyleSheet.create({
  big: { fontSize: 28, fontWeight: 'bold', textAlign: 'center', marginVertical: 16 },
  barBg: { height: 20, backgroundColor: '#ddd', borderRadius: 10 },
  barFill: { height: 20, backgroundColor: '#4f46e5', borderRadius: 10 },
  btn: { backgroundColor: '#4f46e5', padding: 14, borderRadius: 8, alignItems: 'center', marginTop: 20 },
  input: { borderWidth: 1, borderColor: '#ccc', borderRadius: 8, padding: 10, marginTop: 6, backgroundColor: '#fff' },
}); 