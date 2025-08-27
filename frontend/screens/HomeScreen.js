import React, { useEffect, useState } from "react";
import { View, Text, StyleSheet, Image } from "react-native";
import Swiper from "react-native-deck-swiper";
import API from "../utils/api";

export default function HomeScreen({ route }) {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      const res = await API.get("/users");
      setUsers(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  const handleLike = async (cardIndex) => {
    const likedUser = users[cardIndex];
    await API.post(`/users/like/${likedUser._id}`);
  };

  return (
    <View style={styles.container}>
      {users.length > 0 ? (
        <Swiper
          cards={users}
          renderCard={(user) => (
            <View style={styles.card}>
              <Image source={{ uri: user.photo }} style={styles.image} />
              <Text style={styles.name}>{user.name}</Text>
              <Text>{user.bio}</Text>
            </View>
          )}
          onSwipedRight={handleLike}
          stackSize={3}
          backgroundColor="white"
        />
      ) : (
        <Text>No more users</Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, paddingTop: 50 },
  card: { flex: 0.75, borderRadius: 10, shadowColor: "#000", shadowOpacity: 0.1, shadowRadius: 5, alignItems: "center", backgroundColor: "white" },
  image: { width: "100%", height: 300, borderRadius: 10 },
  name: { fontSize: 24, fontWeight: "bold", marginTop: 10 },
});
