import React, { useState } from 'react';
import { View, Text, StyleSheet, Image, Dimensions, Alert } from 'react-native';
import Swiper from 'react-native-deck-swiper';
import API from '../utils/api'; // <-- Import your API utility

const { width } = Dimensions.get('window');

// Replace static users with data from your backend in the future!
const users = [
  { id: 1, name: 'Alice', age: 25, image: require('../assets/user1.jpg') },
  { id: 2, name: 'Bob', age: 28, image: require('../assets/user2.jpg') },
  { id: 3, name: 'Charlie', age: 23, image: require('../assets/user3.jpg') },
];

// TODO: Replace this with current logged-in user info
const CURRENT_USER_ID = 123;

export default function SwipeScreen() {
  const [cards, setCards] = useState(users);

  // Send swipe action to backend
  const handleSwipe = async (direction, cardIndex) => {
    const targetUser = cards[cardIndex];
    if (!targetUser) return;
    try {
      const res = await API.post('/api/users/swipe', {
        userId: CURRENT_USER_ID,
        targetId: targetUser.id,
        direction, // 'left' or 'right'
      });
      if (res.data.match) {
        Alert.alert('It\'s a match!', `You matched with ${targetUser.name}`);
      }
      // Optionally update cards here
    } catch (err) {
      console.error('Swipe error:', err.message);
    }
  };

  const renderCard = (card) => (
    <View style={styles.card}>
      <Image source={card.image} style={styles.image} />
      <Text style={styles.text}>{card.name}, {card.age}</Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <Swiper
        cards={cards}
        renderCard={renderCard}
        onSwipedLeft={(cardIndex) => {
          console.log('Disliked:', cards[cardIndex]?.name);
          handleSwipe('left', cardIndex);
        }}
        onSwipedRight={(cardIndex) => {
          console.log('Liked:', cards[cardIndex]?.name);
          handleSwipe('right', cardIndex);
        }}
        cardIndex={0}
        backgroundColor="transparent"
        stackSize={3}
        verticalSwipe={false}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#0f172a' },
  card: { width: width - 40, height: 400, borderRadius: 10, backgroundColor: '#fff', overflow: 'hidden', alignItems: 'center', justifyContent: 'center', elevation: 5 },
  image: { width: '100%', height: '85%' },
  text: { fontSize: 22, fontWeight: 'bold', marginTop: 10 },
});