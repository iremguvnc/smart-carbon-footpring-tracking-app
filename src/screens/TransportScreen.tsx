import React, { useState } from 'react';
import {
  View, Text, StyleSheet, TextInput,
  TouchableOpacity, ScrollView, Alert, Modal, FlatList,
} from 'react-native';
import { saveEmission } from '../store/emissionStore';

const TRANSPORT_OPTIONS = [
  { label: '🚗 Road', value: 'karayolu', factor: 0.20 },
  { label: '🚂 Rail', value: 'demiryolu', factor: 0.04 },
  { label: '🚢 Sea', value: 'denizyolu', factor: 0.13 },
  { label: '✈️ Air', value: 'havayolu', factor: 0.25 },
];

export default function TransportScreen() {
  const [selected, setSelected] = useState(TRANSPORT_OPTIONS[0]);
  const [km, setKm] = useState('');
  const [emission, setEmission] = useState<number | null>(null);
  const [modalVisible, setModalVisible] = useState(false);

  const calculate = async () => {
    const kmValue = parseFloat(km);
    if (isNaN(kmValue) || kmValue <= 0) {
      Alert.alert('Error', 'Please enter a valid km value.');
      return;
    }
    const result = selected.factor * kmValue;
    setEmission(result);
    await saveEmission('transport', result);
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.header}>🚗 Transportation Emissions</Text>

      {/* ilk bar */}
      <View style={styles.card}>
        <Text style={styles.label}>Please select a transportation type:</Text>
        <TouchableOpacity
          style={styles.dropdown}
          onPress={() => setModalVisible(true)}
        >
          <Text style={styles.dropdownText}>{selected.label}</Text>
          <Text style={styles.arrow}>▼</Text>
        </TouchableOpacity>
      </View>

      {/* modal*/}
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
            <Text style={styles.modalTitle}>Select Transportation Type</Text>
            <FlatList
              data={TRANSPORT_OPTIONS}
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
                    Factor: {item.factor} km CO₂/km
                  </Text>
                </TouchableOpacity>
              )}
            />
          </View>
        </TouchableOpacity>
      </Modal>

      {/* ikinci bar*/}
      <View style={styles.card}>
        <Text style={styles.label}>Enter the distance value (km):</Text>
        <TextInput
          style={styles.input}
          keyboardType="numeric"
          placeholder="Example: 150"
          placeholderTextColor="#aaa"
          value={km}
          onChangeText={setKm}
        />
      </View>

      <TouchableOpacity style={styles.button} onPress={calculate}>
        <Text style={styles.buttonText}>Calculate</Text>
      </TouchableOpacity>

      {/* üçüncü*/}
      <View style={[styles.card, styles.resultCard]}>
        <Text style={styles.label}>Carbon Emissions:</Text>
        <Text style={styles.resultText}>
          {emission !== null ? `${emission.toFixed(2)} kg CO₂` : '— kg CO₂'}
        </Text>
        {emission !== null && (
          <Text style={styles.factorText}>
            {selected.factor} × {km} km = {emission.toFixed(2)} kg CO₂
          </Text>
        )}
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
    color: '#2E7D32', 
    marginBottom: 20, 
    marginTop: 10 
  },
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
    marginBottom: 10 },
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
    color: '#888' },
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
    backgroundColor: '#E8F5E9', 
    borderWidth: 1, 
    borderColor: '#4CAF50' },
  modalItemText: { 
    fontSize: 15, 
    color: '#333', 
    fontWeight: '500' 
  },
  modalItemTextSelected: { 
    color: '#2E7D32', 
    fontWeight: 'bold' },
  modalItemFactor: { 
    fontSize: 12, 
    color: '#888', 
    marginTop: 2 
  },
  input: {
    borderWidth: 1, 
    borderColor: '#ddd', 
    borderRadius: 8,
    padding: 12, 
    fontSize: 16, 
    color: '#333',
  },
  button: {
    backgroundColor: '#4CAF50', 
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
    backgroundColor: '#E8F5E9',
    borderWidth: 1, 
    borderColor: '#A5D6A7' },
  resultText: { 
    fontSize: 28, 
    fontWeight: 'bold', 
    color: '#2E7D32', 
    textAlign: 'center', 
    marginVertical: 8 
  },
  factorText: { 
    fontSize: 13, 
    color: '#888', 
    textAlign: 'center' },
});