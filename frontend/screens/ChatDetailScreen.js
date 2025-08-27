import React, { useContext, useState, useEffect } from 'react';
import { View, Text, FlatList, TextInput, TouchableOpacity, StyleSheet } from 'react-native';
import { AppContext } from '../context/AppContext';

export default function ChatDetailScreen({ route }) {
  const { user } = route.params; // get user from navigation
  const { chats, sendMessage } = useContext(AppContext);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState([]);

  useEffect(() => {
    // Load messages for this user
    setMessages(chats[user] || []);
  }, [chats, user]);

  const handleSend = () => {
    if (!input.trim()) return;
    sendMessage(user, input); // send message in context
    setInput('');
  };

  return (
    <View style={styles.container}>
      <FlatList
        data={messages}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={[styles.message, item.sender === 'You' ? styles.myMessage : styles.theirMessage]}>
            <Text style={styles.text}>{item.text}</Text>
          </View>
        )}
      />
      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          placeholder="Type a message..."
          value={input}
          onChangeText={setInput}
        />
        <TouchableOpacity style={styles.sendButton} onPress={handleSend}>
          <Text style={{ color: '#fff' }}>Send</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0f172a', padding: 10 },
  message: { padding: 10, borderRadius: 10, marginVertical: 5, maxWidth: '70%' },
  myMessage: { backgroundColor: '#3b82f6', alignSelf: 'flex-end' },
  theirMessage: { backgroundColor: '#fff', alignSelf: 'flex-start' },
  text: { color: '#000' },
  inputContainer: { flexDirection: 'row', alignItems: 'center', marginTop: 10 },
  input: { flex: 1, backgroundColor: '#fff', padding: 10, borderRadius: 25, marginRight: 10 },
  sendButton: { backgroundColor: '#3b82f6', padding: 10, borderRadius: 25 },
});
