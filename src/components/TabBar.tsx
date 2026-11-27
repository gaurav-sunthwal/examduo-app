import { Platform, Pressable, StyleSheet, Text, View } from 'react-native';
import type { BottomTabBarProps } from '@react-navigation/bottom-tabs';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { BlurView } from 'expo-blur';
import { House, SquareText, Trophy, UserRound, Users } from 'lucide-react-native';

import { colors, fonts } from '../theme';

// Sizes/strokes worked out from the Figma vectors (lucide draws on a 24 grid, not edge to edge).
const tabs = {
  Home: { Icon: House, size: 24, stroke: 1.4 },
  'My Courses': { Icon: SquareText, size: 21, stroke: 1.32 },
  Scoreboard: { Icon: Trophy, size: 20, stroke: 1.24 },
  Community: { Icon: Users, size: 24, stroke: 1.4 },
  Profile: { Icon: UserRound, size: 24, stroke: 1.4 },
};

// Real blur on iOS. Android's BlurView only draws a faint tint without blurring,
// so there a near-solid white reads closer to the Figma glass.
const Bar = Platform.OS === 'ios' ? BlurView : View;

// Floating glass bar from the Figma nav-bar component.
export default function TabBar({ state, navigation }: BottomTabBarProps) {
  const insets = useSafeAreaInsets();
  // Figma keeps it 7pt off the bottom edge. The iPhone home indicator is just a thin line,
  // so that's fine there; Android's 3-button nav would cover it, so respect the inset.
  const bottom = Platform.OS === 'ios' ? 7 : insets.bottom + 7;

  return (
    <Bar intensity={30} tint="light" style={[styles.bar, { bottom }]}>
      {state.routes.map((route, index) => {
        const focused = state.index === index;
        const { Icon, size, stroke } = tabs[route.name as keyof typeof tabs];
        const tint = focused ? '#016899' : colors.muted;

        return (
          <Pressable
            key={route.key}
            style={styles.item}
            accessibilityRole="tab"
            accessibilityState={{ selected: focused }}
            onPress={() => {
              const event = navigation.emit({ type: 'tabPress', target: route.key, canPreventDefault: true });
              if (!focused && !event.defaultPrevented) navigation.navigate(route.name);
            }}
          >
            <View style={[styles.iconBox, focused && styles.iconBoxOn]}>
              <Icon size={size} color={tint} strokeWidth={stroke} absoluteStrokeWidth />
            </View>
            <Text style={[styles.label, { color: tint }]} numberOfLines={1}>
              {route.name}
            </Text>
          </Pressable>
        );
      })}
    </Bar>
  );
}

const styles = StyleSheet.create({
  bar: {
    position: 'absolute',
    left: 6,
    right: 7,
    height: 80,
    flexDirection: 'row',
    alignItems: 'center',
    // Equal slots instead of Figma's fixed 20pt gaps, so all five fit on narrow phones too.
    paddingHorizontal: 8,
    borderRadius: 16,
    overflow: 'hidden',
    backgroundColor: Platform.OS === 'ios' ? 'rgba(255,255,255,0.8)' : 'rgba(255,255,255,0.97)',
    // Figma strokes this with a light-to-dark grey gradient, top to bottom.
    borderWidth: 1,
    borderColor: '#DEDEDE',
    borderTopColor: '#EDEDED',
    borderBottomColor: '#CCCCCC',
  },
  item: { flex: 1, alignItems: 'center', gap: 4 },
  iconBox: { width: 42, height: 42, alignItems: 'center', justifyContent: 'center', borderRadius: 8 },
  iconBoxOn: { backgroundColor: '#CCEFFF' },
  // Fixed width lets "My Courses" overhang its slot a little on 360dp phones instead of truncating.
  label: { width: 76, textAlign: 'center', fontFamily: fonts.bold, fontSize: 12, lineHeight: 12 },
});
