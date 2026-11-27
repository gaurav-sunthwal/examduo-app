import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { Calendar } from 'lucide-react-native';

import type { Course } from '../data/home';
import { colors, fonts } from '../theme';

type Props = { course: Course; onEnroll: () => void };

export default function CourseCard({ course, onEnroll }: Props) {
  return (
    <View style={styles.card}>
      <Image source={course.image} style={styles.image} />

      <View style={styles.body}>
        <Text style={styles.title} numberOfLines={1}>{course.title}</Text>

        <View style={styles.dates}>
          <Calendar size={13} color={colors.muted} strokeWidth={1.1} absoluteStrokeWidth />
          <Text style={styles.datesText}>{course.dates}</Text>
        </View>

        <View style={styles.footer}>
          <View style={styles.priceRow}>
            <Text style={styles.price}>{course.price}</Text>
            <Text style={styles.mrp}>{course.mrp}</Text>
            <View style={styles.badge}>
              <Text style={styles.badgeText}>{course.discount}</Text>
            </View>
          </View>

          <Pressable style={styles.enroll} onPress={onEnroll} accessibilityRole="button">
            <Text style={styles.enrollText}>Enroll</Text>
          </Pressable>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    height: 111,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingHorizontal: 15,
    borderRadius: 16,
    borderWidth: 0.8,
    borderColor: colors.border,
    backgroundColor: colors.white,
  },
  image: { width: 80, height: 80, borderRadius: 24 },
  body: { flex: 1 },
  title: { fontFamily: fonts.black, fontSize: 14, lineHeight: 18, color: colors.ink },
  dates: { flexDirection: 'row', alignItems: 'center', gap: 4, paddingTop: 3 },
  datesText: { fontFamily: fonts.semibold, fontSize: 12, lineHeight: 15, color: colors.muted },
  footer: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingTop: 4, height: 34 },
  priceRow: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  price: { fontFamily: fonts.black, fontSize: 15, lineHeight: 18, color: colors.ink },
  mrp: { fontFamily: fonts.regular, fontSize: 12, lineHeight: 18, color: '#9A9A9A', textDecorationLine: 'line-through' },
  badge: { paddingVertical: 2, paddingHorizontal: 5, borderRadius: 5, backgroundColor: '#FFF1DC' },
  badgeText: { fontFamily: fonts.bold, fontSize: 12, lineHeight: 18, color: '#E88200' },
  // Figma uses an inner shadow along the bottom; a bottom border draws the same thing.
  enroll: {
    height: 30,
    justifyContent: 'center',
    paddingHorizontal: 10,
    borderRadius: 10,
    backgroundColor: colors.primary,
    borderBottomWidth: 3,
    borderBottomColor: colors.primaryDark,
  },
  enrollText: { fontFamily: fonts.black, fontSize: 12, lineHeight: 18, color: colors.white },
});
