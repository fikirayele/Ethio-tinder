import React from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity, Platform } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

export default function App() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      {/* Top Image */}
   <Image
  source={require('../assets/images/love.png')}
  style={styles.image}
  resizeMode="contain"
/>



      {/* Heart Icon */}
      <Ionicons name="heart-outline" size={40} color="#3b82f6" style={styles.icon} />

      {/* Title */}
      <Text style={styles.title}>Welcome to Ethio Match</Text>

      {/* Subtitle */}
      <Text style={styles.subtitle}>
        Find your perfect match and start a beautiful journey.
      </Text>

      {/* Create Account Button */}
      <TouchableOpacity
        style={styles.button}
        onPress={() => router.push('/Register' as const)} // Type-safe
      >
        <Text style={styles.buttonText}>Create Account</Text>
      </TouchableOpacity>

      {/* Login Text */}
      <View style={styles.loginContainer}>
        <Text style={styles.loginText}>Already have an account? </Text>
        <TouchableOpacity onPress={() => router.push('/Login' as const)}>
          <Text style={[styles.loginText, styles.loginLink]}>Log In</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0f172a',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  image: {
    width: 200,
    height: 200,
    marginBottom: 20,
    ...Platform.select({
      web: {
        boxShadow: '0px 4px 8px rgba(0,0,0,0.3)',
        
      },
    }),
  },
  icon: {
    marginBottom: 10,
  },
  title: {
    color: '#fff',
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 10,
    textAlign: 'center',
  },
  subtitle: {
    color: '#9ca3af',
    fontSize: 16,
    textAlign: 'center',
    marginBottom: 30,
    maxWidth: 280,
  },
  button: {
    backgroundColor: '#3b82f6',
    paddingVertical: 14,
    paddingHorizontal: 60,
    borderRadius: 10,
    marginBottom: 30,
    ...Platform.select({
      web: {
        boxShadow: '0px 4px 6px rgba(0,0,0,0.2)',
      },
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.25,
        shadowRadius: 3.84,
      },
      android: {
        elevation: 5,
      },
    }),
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
    textAlign: 'center',
  },
  loginContainer: {
    flexDirection: 'row',
  },
  loginText: {
    color: '#9ca3af',
    fontSize: 14,
  },
  loginLink: {
    fontWeight: 'bold',
    color: '#fff',
  },
});
