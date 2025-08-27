import React from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity } from 'react-native';

export default function ProfileScreen() {
  return (
    <View style={styles.container}>
      <Image source={require('../assets/user1.jpg')} style={styles.avatar} />
      <Text style={styles.name}>Your Name</Text>
      <Text style={styles.bio}>This is a short bio about yourself.</Text>
      <TouchableOpacity style={styles.editButton}>
        <Text style={{ color: '#fff' }}>Edit Profile</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', paddingTop: 50, backgroundColor: '#f2f2f2' },
  avatar: { width: 150, height: 150, borderRadius: 75 },
  name: { fontSize: 24, fontWeight: 'bold', marginTop: 20 },
  bio: { fontSize: 16, color: '#666', textAlign: 'center', marginVertical: 10 },
  editButton: { marginTop: 20, backgroundColor: '#007AFF', padding: 10, borderRadius: 25, paddingHorizontal: 30 },
});
