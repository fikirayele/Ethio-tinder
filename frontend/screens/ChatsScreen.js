import React, { useContext } from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet } from 'react-native';
import { AppContext } from '../context/AppContext';
import { useNavigation } from '@react-navigation/native';

export default function ChatsScreen() {
  const { chats } = useContext(AppContext);
  const navigation = useNavigation();

  // Convert chats object to array of users
  const chatUsers = Object.keys(chats);

  const openChat = (user) => {
    navigation.navigate('ChatDetail', { user });
  };

  return (
    <View style={styles.container}>
      {chatUsers.length === 0 ? (
        <Text style={styles.noChat}>No chats yet</Text>
      ) : (
        <FlatList
          data={chatUsers}
          keyExtractor={(item) => item}
          renderItem={({ item }) => (
            <TouchableOpacity style={styles.chatItem} onPress={() => openChat(item)}>
              <Text style={styles.chatText}>{item}</Text>
              <Text style={styles.latestMessage}>
                {chats[item][chats[item].length - 1].text}
              </Text>
            </TouchableOpacity>
          )}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0f172a', padding: 10 },
  noChat: { color: '#fff', textAlign: 'center', marginTop: 20 },
  chatItem: { backgroundColor: '#fff', padding: 15, borderRadius: 10, marginVertical: 5 },
  chatText: { fontWeight: 'bold', fontSize: 16, color: '#000' },
  latestMessage: { color: '#555', marginTop: 5 },
});
