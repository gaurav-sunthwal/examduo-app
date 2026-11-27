import { useState } from 'react';
import { FlatList, Image, Pressable, StyleSheet, Text, View, useWindowDimensions } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

import { bannerSlides } from '../data/home';
import { colors, fonts } from '../theme';

type Props = { onEnroll: () => void };

export default function PromoCarousel({ onEnroll }: Props) {
  const { width } = useWindowDimensions();
  const [active, setActive] = useState(0);

  return (
    <View>
      <FlatList
        data={bannerSlides}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        keyExtractor={(_, i) => String(i)}
        onMomentumScrollEnd={(e) => setActive(Math.round(e.nativeEvent.contentOffset.x / width))}
        renderItem={({ item }) => (
          <View style={{ width, paddingHorizontal: 12 }}>
            <LinearGradient colors={['#0171AC', '#06A2EB']} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={styles.card}>
              <Image source={item.image} style={styles.kid} />

              <View style={styles.tagRow}>
                <Text style={styles.tag}>{item.tag}</Text>
                <Text style={[styles.tag, { fontFamily: fonts.black }]}>·</Text>
                <Text style={styles.tag}>{item.target}</Text>
              </View>
              <Text style={styles.title}>{item.title}</Text>

              <Text style={styles.price}>{item.price}</Text>
              <Text style={styles.starts}>{item.starts}</Text>

              <Pressable style={styles.enroll} onPress={onEnroll} accessibilityRole="button">
                <Text style={styles.enrollText}>Enroll</Text>
              </Pressable>
            </LinearGradient>
          </View>
        )}
      />

      <View style={styles.dots}>
        {bannerSlides.map((_, i) => (
          <View key={i} style={[styles.dot, i === active && styles.dotActive]} />
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { height: 224, borderRadius: 12, overflow: 'hidden', paddingTop: 30, paddingLeft: 18 },
  kid: { position: 'absolute', right: 0, bottom: 0, width: 142, height: 142 },
  tagRow: { flexDirection: 'row', alignItems: 'center', gap: 5 },
  tag: { fontFamily: fonts.bold, fontSize: 12, lineHeight: 14.4, color: '#EEEEEE' },
  title: { marginTop: 7, fontFamily: fonts.black, fontSize: 19.2, lineHeight: 22.8, color: colors.white },
  price: { marginTop: 26, marginLeft: -2, fontFamily: fonts.extrabold, fontSize: 20, lineHeight: 24, color: colors.white },
  starts: { marginLeft: -2, fontFamily: fonts.semibold, fontSize: 12, lineHeight: 14.4, color: '#E9E9E9' },
  enroll: {
    position: 'absolute',
    left: 18,
    bottom: 17,
    height: 31,
    paddingHorizontal: 14.4,
    justifyContent: 'center',
    borderRadius: 12,
    backgroundColor: colors.white,
  },
  enrollText: { fontFamily: fonts.black, fontSize: 14.4, color: '#1689BC' },
  dots: { flexDirection: 'row', justifyContent: 'center', gap: 5, paddingVertical: 4, marginTop: 8 },
  dot: { width: 5, height: 5, borderRadius: 6, backgroundColor: '#D8D8D8' },
  dotActive: { width: 16, backgroundColor: colors.primary },
});
