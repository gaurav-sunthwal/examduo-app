import { Image, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { BellDot, ChevronDown, Search, ShoppingCart } from 'lucide-react-native';

import { user } from '../data/home';
import { colors, fonts } from '../theme';

export default function HomeHeader() {
  return (
    <View style={styles.wrap}>
      <View style={styles.row}>
        <Image source={user.avatar} style={styles.avatar} />

        <View style={styles.greeting}>
          <Text style={styles.hi}>Hi, {user.name}</Text>
          <Pressable style={styles.examPicker} hitSlop={6}>
            <Text style={styles.exam}>{user.exam}</Text>
            <View style={styles.dot} />
            <Text style={styles.exam}>{user.target}</Text>
            <ChevronDown size={10} color={colors.primaryText} strokeWidth={1.1} absoluteStrokeWidth />
          </Pressable>
        </View>

        <Pressable style={styles.iconBtn} hitSlop={6} accessibilityLabel="Cart">
          <ShoppingCart size={19} color={colors.inkSoft} strokeWidth={1.3} absoluteStrokeWidth />
        </Pressable>
        <Pressable style={styles.iconBtn} hitSlop={6} accessibilityLabel="Notifications">
          <BellDot size={19} color={colors.inkSoft} strokeWidth={1.3} absoluteStrokeWidth />
        </Pressable>
      </View>

      <View style={styles.search}>
        <Search size={14} color={colors.muted} strokeWidth={1.4} absoluteStrokeWidth />
        <TextInput
          style={styles.searchInput}
          placeholder="Search courses, test series"
          placeholderTextColor="#29292980"
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { paddingHorizontal: 12 },
  row: { flexDirection: 'row', alignItems: 'center', height: 48 },
  avatar: { width: 44, height: 44, borderRadius: 22, borderWidth: 0.6, borderColor: '#E1E1E1' },
  greeting: { flex: 1, paddingLeft: 10 },
  hi: { fontFamily: fonts.black, fontSize: 16, lineHeight: 18, color: colors.ink },
  examPicker: { flexDirection: 'row', alignItems: 'center', gap: 5, marginTop: 2, alignSelf: 'flex-start' },
  exam: { fontFamily: fonts.extrabold, fontSize: 14, lineHeight: 18, color: colors.primaryText },
  dot: { width: 3, height: 3, borderRadius: 1.5, backgroundColor: colors.primary },
  iconBtn: { padding: 6.5, marginLeft: 4 },
  search: {
    marginTop: 11,
    height: 44,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 16,
    borderRadius: 12,
    backgroundColor: '#F4F4F4',
    borderWidth: 0.8,
    borderColor: colors.border,
  },
  searchInput: { flex: 1, padding: 0, fontFamily: fonts.regular, fontSize: 16, color: '#292929' },
});
