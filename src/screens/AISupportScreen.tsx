import React, { useState, useRef } from 'react';
import {
  View, Text, StyleSheet, TextInput,
  TouchableOpacity, ScrollView, KeyboardAvoidingView, Platform,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

interface Message {
  role: 'user' | 'assistant';
  content: string;
}

const ECO_RESPONSES = [
  'Try using public transportation to reduce your carbon footprint! 🚌',
  'You can opt for LED bulbs to reduce energy consumption at home. 💡',
  'A plant-based diet significantly reduces carbon emissions. 🌱',
  'Recycling saves both waste and energy. ♻️',
  'Walking or cycling for short distances is a great option! 🚲',
];

export default function AISupportScreen() {
  const [messages, setMessages] = useState<Message[]>([
    { role: 'assistant', content: '👋 Hi! I am your carbon footprint assistant. I can help you with environmentally friendly living. What would you like to ask?' },
  ]);
  const [input, setInput] = useState('');
  const scrollRef = useRef<ScrollView>(null);

  const sendMessage = () => {
    if (!input.trim()) return;
    const userMsg: Message = { role: 'user', content: input };
    const aiMsg: Message = {
      role: 'assistant',
      content: ECO_RESPONSES[Math.floor(Math.random() * ECO_RESPONSES.length)],
    };
    setMessages((prev) => [...prev, userMsg, aiMsg]);
    setInput('');
    setTimeout(() => scrollRef.current?.scrollToEnd({ animated: true }), 100);
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <Text style={styles.header}>🤖 AI Support</Text>
      <ScrollView
        ref={scrollRef}
        style={styles.chatArea}
        contentContainerStyle={{ paddingBottom: 16 }}
      >
        {messages.map((msg, i) => (
          <View
            key={i}
            style={[
              styles.bubble,
              msg.role === 'user' ? styles.userBubble : styles.aiBubble,
            ]}
          >
            <Text style={msg.role === 'user' ? styles.userText : styles.aiText}>
              {msg.content}
            </Text>
          </View>
        ))}
      </ScrollView>

      <View style={styles.inputRow}>
        <TextInput style={styles.input}
          value={input}
          onChangeText={setInput}
          placeholder="Ask a question..."
          placeholderTextColor="#aaa"
          onSubmitEditing={sendMessage}
        />
        <TouchableOpacity style={styles.sendBtn} onPress={sendMessage}>
          <Ionicons name="send" size={20} color="#fff" />
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: '#f0f4f0' },
  header: { 
    fontSize: 22, 
    fontWeight: 'bold', 
    color: '#333', 
    padding: 16, 
    paddingTop: 20 },
  chatArea: { 
    flex: 1, 
    paddingHorizontal: 12 },
  bubble: { 
    maxWidth: '80%', 
    padding: 12, 
    borderRadius: 16, 
    marginVertical: 4 },
  userBubble: { 
    backgroundColor: '#4CAF50', 
    alignSelf: 'flex-end', 
    borderBottomRightRadius: 4 },
  aiBubble: { 
    backgroundColor: '#fff', 
    alignSelf: 'flex-start', 
    borderBottomLeftRadius: 4, 
    elevation: 2 },
  userText: { 
    color: '#fff', 
    fontSize: 15 },
  aiText: { 
    color: '#333', 
    fontSize: 15 },
  inputRow: { 
    flexDirection: 'row', 
    padding: 12, 
    backgroundColor: '#fff', 
    alignItems: 'center', 
    gap: 8 },
  input: { 
    flex: 1, 
    borderWidth: 1, 
    borderColor: '#ddd', 
    borderRadius: 24, 
    paddingHorizontal: 16, 
    paddingVertical: 10, 
    fontSize: 15 },
  sendBtn: { 
    backgroundColor: '#4CAF50', 
    width: 44, 
    height: 44, 
    borderRadius: 22, 
    justifyContent: 'center', 
    alignItems: 'center' },
});