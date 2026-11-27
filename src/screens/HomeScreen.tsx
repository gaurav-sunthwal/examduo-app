import { useState } from 'react';
import { LayoutAnimation, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';

import type { RootStackParamList } from '../../App';
import CourseCard from '../components/CourseCard';
import FilterChips from '../components/FilterChips';
import HomeHeader from '../components/HomeHeader';
import PromoCarousel from '../components/PromoCarousel';
import SelectionsCard from '../components/SelectionsCard';
import TopperChip from '../components/TopperChip';
import { courses, examFilters, PRACTICE_URL, toppers } from '../data/home';
import { colors, fonts } from '../theme';

export default function HomeScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const insets = useSafeAreaInsets();
  const [filter, setFilter] = useState(examFilters[0]);

  const visibleCourses = filter === 'All' ? courses : courses.filter((c) => c.tags.includes(filter));

  const changeFilter = (next: string) => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    setFilter(next);
  };

  const openPractice = () => navigation.navigate('Practice', { url: PRACTICE_URL });

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={{ paddingTop: Math.max(insets.top - 6, 8), paddingBottom: insets.bottom + 120, gap: 20 }}
      showsVerticalScrollIndicator={false}
      keyboardShouldPersistTaps="handled"
    >
      <HomeHeader />
      <PromoCarousel onEnroll={openPractice} />

      <View>
        <Text style={[styles.sectionTitle, styles.recommendedTitle]}>Recommended for you</Text>
        <FilterChips items={examFilters} selected={filter} onSelect={changeFilter} />
        <View style={styles.courses}>
          {visibleCourses.map((c) => (
            <CourseCard key={c.id} course={c} onEnroll={openPractice} />
          ))}
          {visibleCourses.length === 0 && <Text style={styles.empty}>No {filter} courses yet</Text>}
        </View>
      </View>

      <View>
        <Text style={[styles.sectionTitle, styles.selectionsTitle]}>Our selections</Text>
        <SelectionsCard />
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.toppers}>
          {toppers.map((t) => (
            <TopperChip key={t.name} topper={t} />
          ))}
        </ScrollView>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.white },
  sectionTitle: { paddingHorizontal: 12, fontFamily: fonts.black, fontSize: 18, lineHeight: 24, color: colors.ink },
  recommendedTitle: { paddingVertical: 10, marginBottom: 12 },
  selectionsTitle: { paddingVertical: 2, marginBottom: 20 },
  courses: { padding: 12, gap: 11 },
  empty: { paddingVertical: 32, textAlign: 'center', fontFamily: fonts.semibold, fontSize: 14, color: colors.muted },
  toppers: { gap: 8, paddingHorizontal: 16, paddingTop: 18 },
});
