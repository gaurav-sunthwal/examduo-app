import { useEffect, useRef } from 'react';
import { Alert } from 'react-native';
import NetInfo from '@react-native-community/netinfo';

// Shows a pop-up whenever Wi-Fi goes on or off. The first reading is just the
// starting state, so we stay quiet until it actually changes.
export function useWifiAlert() {
  const lastWifi = useRef<boolean | null>(null);

  useEffect(() => {
    return NetInfo.addEventListener((state) => {
      const onWifi = state.type === 'wifi' && state.isConnected !== false;

      if (lastWifi.current !== null && lastWifi.current !== onWifi) {
        Alert.alert(onWifi ? 'Connected to Wi-Fi Network' : 'Not Connected to Wi-Fi Network');
      }
      lastWifi.current = onWifi;
    });
  }, []);
}
