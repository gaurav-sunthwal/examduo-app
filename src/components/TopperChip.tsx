import { Image, StyleSheet, Text, View } from 'react-native';

import type { Topper } from '../data/home';
import { colors, fonts } from '../theme';

const initials = (name: string) => name.split(' ').map((w) => w[0]).join('').slice(0, 2);

export default function TopperChip({ topper }: { topper: Topper }) {
  return (
    <View style={styles.chip}>
      {topper.photo ? (
        <Image source={topper.photo} style={styles.photo} />
      ) : (
        <View style={styles.initials}>
          <Text style={styles.initialsText}>{initials(topper.name)}</Text>
        </View>
      )}

      <View style={styles.info}>
        <Text style={styles.name} numberOfLines={1}>{topper.name}</Text>
        <Text style={styles.exam} numberOfLines={1}>{topper.exam}</Text>
      </View>

      <View style={styles.rank}>
        <Text style={styles.rankText}>{topper.rank}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  chip: {
    width: 237,
    height: 63,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    padding: 8,
    borderRadius: 14,
    borderWidth: 0.8,
    borderColor: colors.border,
    backgroundColor: '#F7FCFF',
  },
  photo: { width: 40, height: 40, borderRadius: 20 },
  initials: { width: 37, height: 37, borderRadius: 19, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.primarySoft },
  initialsText: { fontFamily: fonts.black, fontSize: 12, color: '#1685B8' },
  info: { flex: 1 },
  name: { fontFamily: fonts.black, fontSize: 12, lineHeight: 18, color: colors.ink },
  exam: { fontFamily: fonts.semibold, fontSize: 12, lineHeight: 18, color: colors.muted },
  rank: { paddingVertical: 3, paddingHorizontal: 6, borderRadius: 6, backgroundColor: colors.primarySoft },
  rankText: { fontFamily: fonts.black, fontSize: 12, lineHeight: 18, color: '#1482B2' },
});
