import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { colors, fonts } from '../theme';

// A row of choices where one can be selected.
export default function Chips({ options, selected, onSelect }) {
  return (
    <View style={styles.row}>
      {options.map((o) => (
        <TouchableOpacity key={o} onPress={() => onSelect(o)} style={[styles.chip, o === selected && styles.chipOn]}>
          <Text style={[styles.text, o === selected && styles.textOn]}>{o}</Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  chip: { backgroundColor: colors.card, borderWidth: 1, borderColor: colors.track, borderRadius: 14, paddingHorizontal: 14, paddingVertical: 9 },
  chipOn: { backgroundColor: colors.primary, borderColor: colors.primary },
  text: { fontFamily: fonts.semiBold, fontSize: 14, color: colors.text },
  textOn: { color: '#fff' },
});
