import { Alert, Platform } from 'react-native';

/** Shows a short message. React Native's Alert does nothing on the web, so the web uses the browser's alert. */
export function notify(title: string, message: string): void {
  if (Platform.OS === 'web') {
    window.alert(`${title}\n\n${message}`);
    return;
  }
  Alert.alert(title, message);
}
