import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function Swipe() {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Swipe Screen</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#0f172a' },
  text: { color: '#fff', fontSize: 24, fontWeight: 'bold' },
});
