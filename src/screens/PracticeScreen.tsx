import { useCallback, useRef } from 'react';
import { BackHandler } from 'react-native';
import { WebView } from 'react-native-webview';
import { useFocusEffect } from '@react-navigation/native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';

import type { RootStackParamList } from '../../App';

type Props = NativeStackScreenProps<RootStackParamList, 'Practice'>;

export default function PracticeScreen({ route }: Props) {
  const webRef = useRef<WebView<{}>>(null);
  const canGoBack = useRef(false);

  // Android back button: step back inside the site first, then leave to Home.
  useFocusEffect(
    useCallback(() => {
      const sub = BackHandler.addEventListener('hardwareBackPress', () => {
        if (!canGoBack.current) return false;
        webRef.current?.goBack();
        return true;
      });
      return () => sub.remove();
    }, []),
  );

  return (
    // explicit {} works around the lib's default generic (undefined) collapsing props to never
    <WebView<{}>
      ref={webRef}
      source={{ uri: route.params.url }}
      startInLoadingState
      onNavigationStateChange={(nav) => (canGoBack.current = nav.canGoBack)}
    />
  );
}
