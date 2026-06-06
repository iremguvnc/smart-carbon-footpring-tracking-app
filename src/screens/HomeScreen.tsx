import React from 'react';
import { View, Text, StyleSheet, ImageBackground, TouchableOpacity, StatusBar } from 'react-native';
import { DrawerActions, useNavigation } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';

export default function HomeScreen() {
  const navigation = useNavigation();

  return (
    <ImageBackground
      source={{uri:"https://i.pinimg.com/1200x/e6/c1/f4/e6c1f42ec596bad3fd488afa99136d9b.jpg"}}
      style={styles.background}
      resizeMode="cover"
    >
      <StatusBar translucent backgroundColor="transparent" />
      <View style={styles.overlay}>
        <TouchableOpacity
          style={styles.menuButton}
          onPress={() => navigation.dispatch(DrawerActions.openDrawer())}
        >
          <Ionicons name="menu" size={32} color="#fff" />
        </TouchableOpacity>

        <View style={styles.centerContent}>
          <Ionicons name="leaf-outline" size={95} color="#4CAF50" />
          <Text style={styles.title}>Smart Carbon</Text>
          <Text style={styles.subtitle}>Footprint Tracker</Text>
          <Text style={styles.description}>
            Track your carbon footprint,{'\n'}protect the planet 
          </Text>
        </View>
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  background: { flex: 1 },
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.26)',
    paddingTop: 50,
  },
  menuButton: {
    marginLeft: 20,
    marginTop: 10,
    width: 44,
    height: 44,
    justifyContent: 'center',
  },
  centerContent: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 10,
  },
  title: {
    fontSize: 50,
    fontWeight: 'bold',
    color: '#fff',
    letterSpacing: 1,
  },
  subtitle: {
    fontSize: 36,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 10,
  },
  description: {
    fontSize: 20,
    color: '#fff',
    textAlign: 'center',
    lineHeight: 26,
  },
});