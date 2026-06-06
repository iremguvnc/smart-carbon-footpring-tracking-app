import React, { useState } from 'react';
import {
  View, Text, StyleSheet, TextInput,
  TouchableOpacity, ScrollView, Alert, Modal, FlatList,
} from 'react-native';
import { saveEmission } from '../store/emissionStore';

const FOOD_OPTIONS = [
  { label: '🍖 Omniver', value: 'omniver', factor: 8.0 },
  { label: '🥗 Vegetarian', value: 'vejeteryan', factor: 4.5 },
  { label: '🌱 Vegan', value: 'vegan', factor: 3.0 },
];

export default function FoodScreen() {
  const [selected, setSelected] = useState(FOOD_OPTIONS[0]);
  const [days, setDays] = useState('');
  const [emission, setEmission] = useState<number | null>(null);
  const [modalVisible, setModalVisible] = useState(false);

  const calculate = async () => {
    const val = parseFloat(days);
    if (isNaN(val) || val <= 0) {
      Alert.alert('Error', 'Please enter a valid date value.');
      return;
    }
    const result = selected.factor * val;
    setEmission(result);
    await saveEmission('food', result);
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.header}>🍽️ Food Emissions</Text>

      {/* ilk bar */}
      <View style={styles.card}>
        <Text style={styles.label}>Please select a food type:</Text>
        <TouchableOpacity
          style={styles.dropdown}
          onPress={() => setModalVisible(true)}
        >
          <Text style={styles.dropdownText}>{selected.label}</Text>
          <Text style={styles.arrow}>▼</Text>
        </TouchableOpacity>
      </View>

      {/* mpdal */}
      <Modal
        visible={modalVisible}
        transparent
        animationType="fade"
        onRequestClose={() => setModalVisible(false)}
      >
        <TouchableOpacity
          style={styles.modalOverlay}
          onPress={() => setModalVisible(false)}
        >
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Select Diet Type</Text>
            <FlatList
              data={FOOD_OPTIONS}
              keyExtractor={(item) => item.value}
              renderItem={({ item }) => (
                <TouchableOpacity
                  style={[
                    styles.modalItem,
                    selected.value === item.value && styles.modalItemSelected,
                  ]}
                  onPress={() => {
                    setSelected(item);
                    setModalVisible(false);
                  }}
                >
                  <Text style={[
                    styles.modalItemText,
                    selected.value === item.value && styles.modalItemTextSelected,
                  ]}>
                    {item.label}
                  </Text>
                  <Text style={styles.modalItemFactor}>
                    Factor: {item.factor} kg CO₂/day
                  </Text>
                </TouchableOpacity>
              )}
            />
          </View>
        </TouchableOpacity>
      </Modal>

      {/* ikinci bar  */}
      <View style={styles.card}>
        <Text style={styles.label}>Enter the number of days:</Text>
        <TextInput style={styles.input}
          keyboardType="numeric"
          placeholder="Example: 30"
          placeholderTextColor="#aaa"
          value={days}
          onChangeText={setDays}
        />
      </View>

      <TouchableOpacity style={styles.button} onPress={calculate}>
        <Text style={styles.buttonText}>Calculate</Text>
      </TouchableOpacity>

      {/* üçüncübar */}
      <View style={[styles.card, styles.resultCard]}>
        <Text style={styles.label}>Carbon Emissions:</Text>
        <Text style={styles.resultText}>
          {emission !== null ? `${emission.toFixed(2)} kg CO₂` : '— kg CO₂'}
        </Text>
        {emission !== null && (
          <Text style={styles.factorText}>
            {selected.factor} × {days} day = {emission.toFixed(2)} kg CO₂
          </Text>
        )}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: '#fffbf0', 
    padding: 16 },
  header: { 
    fontSize: 24, 
    fontWeight: 'bold', 
    color: '#E65100', 
    marginBottom: 20, 
    marginTop: 10 },
  card: {
    backgroundColor: '#fff', 
    borderRadius: 12, 
    padding: 16,
    marginBottom: 16, 
    elevation: 3,
    shadowColor: '#000', 
    shadowOpacity: 0.08, 
    shadowRadius: 6,
  },
  label: { 
    fontSize: 15, 
    fontWeight: '600', 
    color: '#555', 
    marginBottom: 10 
  },
  dropdown: {
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    alignItems: 'center',
    borderWidth: 1, 
    borderColor: '#ddd', 
    borderRadius: 8,
    padding: 14, 
    backgroundColor: '#f9f9f9',
  },
  dropdownText: { 
    fontSize: 15, 
    color: '#333' 
  },
  arrow: { 
    fontSize: 12, 
    color: '#888' 
  },
  modalOverlay: {
    flex: 1, 
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center', 
    alignItems: 'center',
  },
  modalContent: {
    backgroundColor: '#fff', 
    borderRadius: 16,
    padding: 20, 
    width: '85%', 
    maxHeight: '60%',
  },
  modalTitle: {
    fontSize: 18, 
    fontWeight: 'bold', 
    color: '#333',
    marginBottom: 16, 
    textAlign: 'center',
  },
  modalItem: {
    padding: 14, 
    borderRadius: 10,
    marginBottom: 8, 
    backgroundColor: '#f5f5f5',
  },
  modalItemSelected: { 
    backgroundColor: '#FFF3E0', 
    borderWidth: 1, 
    borderColor: '#F57C00' 
  },
  modalItemText: { 
    fontSize: 15, 
    color: '#333', 
    fontWeight: '500' },
  modalItemTextSelected: { 
    color: '#E65100', 
    fontWeight: 'bold' },
  modalItemFactor: { 
    fontSize: 12, 
    color: '#888',
     marginTop: 2 },
  input: {
    borderWidth: 1, 
    borderColor: '#ddd', 
    borderRadius: 8,
    padding: 12, 
    fontSize: 16, 
    color: '#333',
  },
  button: {
    backgroundColor: '#F57C00', 
    padding: 16, 
    borderRadius: 12,
    alignItems: 'center', 
    marginBottom: 16,
  },
  buttonText: { 
    color: '#fff', 
    fontSize: 16, 
    fontWeight: 'bold' },
  resultCard: { 
    backgroundColor: '#FFF3E0', 
    borderWidth: 1, 
    borderColor: '#FFCC80' 
  },
  resultText: { 
    fontSize: 28, 
    fontWeight: 'bold', 
    color: '#E65100', 
    textAlign: 'center', 
    marginVertical: 8 },
  factorText: { 
    fontSize: 13, 
    color: '#888', 
    textAlign: 'center' 
  },
});