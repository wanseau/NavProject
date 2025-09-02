// app/home.tsx

import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Image, ScrollView, SafeAreaView } from 'react-native';
import { useRouter } from 'expo-router'; // Import useRouter

const HomeScreen = () => {
  const router = useRouter(); // Get the router object

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollViewContent}>
        <View style={styles.content}>
          <Text style={styles.welcomeText}>Welcome to the Home Screen!</Text>
          <Image
            source={require('../assets/images/react-logo.png')} // Make sure logo.png is in the root assets folder
            style={styles.logo}
          />
          <Text style={styles.infoText}>
            This screen uses a View inside a ScrollView.
          </Text>
          <TouchableOpacity
            style={styles.button}
            onPress={() => router.back()} // Use router.back() to go to the previous screen
          >
            <Text style={styles.buttonText}>Go Back to Login</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

// Styles remain the same
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  scrollViewContent: { flexGrow: 1, justifyContent: 'center', alignItems: 'center', padding: 20 },
  content: { width: '100%', alignItems: 'center' },
  welcomeText: { fontSize: 24, fontWeight: 'bold', color: '#333', marginBottom: 20 },
  logo: { width: 150, height: 150, resizeMode: 'contain', marginBottom: 20 },
  infoText: { fontSize: 16, textAlign: 'center', color: '#666', marginBottom: 30, paddingHorizontal: 20 },
  button: { width: '100%', height: 50, backgroundColor: '#6c757d', justifyContent: 'center', alignItems: 'center', borderRadius: 8 },
  buttonText: { color: '#fff', fontSize: 18, fontWeight: 'bold' },
});

export default HomeScreen;