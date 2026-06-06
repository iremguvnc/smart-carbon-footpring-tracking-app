import React, { useState, useCallback } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { getEmissions, EmissionData } from '../store/emissionStore';

export default function CalculatorScreen() {
  const [data, setData] = useState<EmissionData>({ transport: 0, homeEnergy: 0, food: 0, waste: 0 });

  useFocusEffect(
    useCallback(() => {
      getEmissions().then(setData);
    }, [])
  );

  const total = data.transport + data.homeEnergy + data.food + data.waste;

  const categories = [
    { label: '🚗 Transport', value: data.transport, color: '#4CAF50' },
    { label: '🏠 Home Energy', value: data.homeEnergy, color: '#1976D2' },
    { label: '🍽️ Food', value: data.food, color: '#F57C00' },
    { label: '🗑️ Waste', value: data.waste, color: '#795548' },
  ];

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.header}>🧮 Total Carbon Account</Text>

      {categories.map((cat) => (
        <View key={cat.label} style={styles.card}>
          <Text style={styles.catLabel}>{cat.label}</Text>
          <Text style={[styles.catValue, { color: cat.color }]}>
            {cat.value.toFixed(2)} kg CO₂
          </Text>
        </View>
      ))}

      <View style={styles.totalCard}>
        <Text style={styles.totalLabel}>🌍 Total Emissions</Text>
        <Text style={[styles.totalValue, { color: total > 50 ? '#c62828' : '#2E7D32' }]}>
          {total.toFixed(2)} kg CO₂
        </Text>
        <Text style={styles.hint}>
          {total > 50
            ? '⚠️ Your carbon footprint is high, take action!'
            : '✅ Excellent! Your carbon footprint is at a reasonable level.'}
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: '#f0f4f0', 
    padding: 16 },
  header: { 
    fontSize: 24, 
    fontWeight: 'bold', 
    color: '#333', 
    marginBottom: 20, 
    marginTop: 10 },
  card: {
    backgroundColor: '#fff', 
    borderRadius: 12, 
    padding: 16,
    marginBottom: 12, 
    elevation: 3,
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    alignItems: 'center',
  },
  catLabel: { 
    fontSize: 16, 
    color: '#444', 
    fontWeight: '500' },
  catValue: { 
    fontSize: 18, 
    fontWeight: 'bold' },
  totalCard: {
    backgroundColor: '#E8F5E9', 
    borderRadius: 16, 
    padding: 24,
    marginTop: 8, 
    alignItems: 'center', 
    elevation: 4,
    borderWidth: 2, 
    borderColor: '#A5D6A7',
  },
  totalLabel: { 
    fontSize: 20, 
    fontWeight: 'bold', 
    color: '#333', 
    marginBottom: 8 },
  totalValue: { 
    fontSize: 40, 
    fontWeight: 'bold', 
    marginBottom: 8 },
  hint: { 
    fontSize: 14, 
    color: '#555', 
    textAlign: 'center' },
});