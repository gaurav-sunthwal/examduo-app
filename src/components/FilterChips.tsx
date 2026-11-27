import { Pressable, ScrollView, StyleSheet, Text } from 'react-native';

import { colors, fonts } from '../theme';

type Props = { items: string[]; selected: string; onSelect: (item: string) => void };

export default function FilterChips({ items, selected, onSelect }: Props) {
  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.row}>
      {items.map((item) => {
        const on = item === selected;
        return (
          <Pressable key={item} onPress={() => onSelect(item)} style={[styles.chip, on && styles.chipOn]}>
            <Text style={[styles.text, on && styles.textOn]}>{item}</Text>
          </Pressable>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  row: { gap: 8, paddingHorizontal: 12 },
  chip: {
    height: 43,
    justifyContent: 'center',
    paddingHorizontal: 15.6,
    borderRadius: 14.4,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.white,
  },
  chipOn: { backgroundColor: colors.primarySoft, borderColor: colors.primary },
  text: { fontFamily: fonts.extrabold, fontSize: 14.4, lineHeight: 21.6, color: colors.chipText },
  textOn: { color: colors.primarySoftText },
});
