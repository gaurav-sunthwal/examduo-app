import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { selections } from '../data/home';
import { colors, fonts } from '../theme';

export default function SelectionsCard() {
  const [exam, setExam] = useState(selections.exams[0]);
  const [year, setYear] = useState(selections.years[0]);

  return (
    <View style={styles.card}>
      <View style={styles.segment}>
        {selections.exams.map((e) => (
          <Pressable key={e} onPress={() => setExam(e)} style={[styles.segBtn, e === exam && styles.segBtnOn]}>
            <Text style={[styles.segText, e === exam && styles.segTextOn]}>{e}</Text>
          </Pressable>
        ))}
      </View>

      <View style={styles.stats}>
        <Text style={styles.count}>{selections.counts[exam][year]}</Text>
        <Text style={styles.caption}>selections in {year}</Text>
        <Text style={styles.note}>{selections.note}</Text>
      </View>

      <View style={styles.years}>
        {selections.years.map((y) => (
          <Pressable key={y} onPress={() => setYear(y)} style={[styles.year, y === year && styles.yearOn]}>
            <Text style={[styles.yearText, y === year && styles.yearTextOn]}>{y}</Text>
          </Pressable>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    marginHorizontal: 12,
    padding: 12,
    borderRadius: 16,
    borderWidth: 0.8,
    borderColor: colors.border,
    backgroundColor: colors.white,
  },
  segment: { flexDirection: 'row', padding: 3, borderRadius: 11, backgroundColor: '#F2F2F2' },
  segBtn: { flex: 1, height: 35, alignItems: 'center', justifyContent: 'center', borderRadius: 9 },
  segBtnOn: { backgroundColor: colors.primarySoft },
  segText: { fontFamily: fonts.black, fontSize: 16, lineHeight: 18, color: '#777777' },
  segTextOn: { color: '#1484B5' },
  stats: { alignItems: 'center', paddingTop: 12, paddingBottom: 11 },
  count: { fontFamily: fonts.black, fontSize: 51, lineHeight: 56, color: colors.ink },
  caption: { fontFamily: fonts.extrabold, fontSize: 14, lineHeight: 18, color: colors.inkSoft },
  note: { marginTop: 5, fontFamily: fonts.semibold, fontSize: 12, lineHeight: 18, color: '#7A7A7A' },
  years: { flexDirection: 'row', gap: 4 },
  year: {
    flex: 1,
    height: 30,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 8,
    borderWidth: 0.8,
    borderColor: '#E9E9E9',
  },
  yearOn: { backgroundColor: colors.primarySoft, borderColor: colors.primary },
  yearText: { fontFamily: fonts.extrabold, fontSize: 12, lineHeight: 18, color: colors.chipText },
  yearTextOn: { color: colors.primarySoftText },
});
