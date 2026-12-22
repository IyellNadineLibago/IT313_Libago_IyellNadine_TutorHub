// src/screens/MyBookingsScreen.tsx
import { StyleSheet, Text, View } from 'react-native';

export function MyBookingsScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Your booked sessions will appear here.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 16 },
  text: { fontSize: 15, color: '#6B7280' },
});