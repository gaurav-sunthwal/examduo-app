import { StyleSheet, Text, View } from 'react-native';
import { useRoute } from '@react-navigation/native';

import { colors, fonts } from '../theme';

export default function PlaceholderScreen() {
  const { name } = useRoute();
  return (
    <View style={styles.container}>
      <Text style={styles.title}>{name}</Text>
      <Text style={styles.text}>Coming soon</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.white },
  title: { fontFamily: fonts.black, fontSize: 18, color: colors.ink },
  text: { marginTop: 4, fontFamily: fonts.semibold, fontSize: 14, color: colors.muted },
});
