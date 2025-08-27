import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, Image, Modal, Alert, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';
import * as ImagePicker from 'expo-image-picker';

export default function Register() {
  const router = useRouter();

  const [profilePic, setProfilePic] = useState(null);
  const [username, setUsername] = useState('');
  const [fullName, setFullName] = useState('');
  const [countryCode, setCountryCode] = useState({ code: '+251', flag: '🇪🇹' });
  const [phone, setPhone] = useState('');
  const [bio, setBio] = useState('');
  const [religion, setReligion] = useState('');
  const [showReligionModal, setShowReligionModal] = useState(false);
  const [interests, setInterests] = useState([]);
  const [lookingFor, setLookingFor] = useState('');
  const [showCountryModal, setShowCountryModal] = useState(false);
  const [showLookingForModal, setShowLookingForModal] = useState(false);
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const religionsList = ['Christian', 'Muslim', 'Other'];
  const countryList = [
    { code: '+1', flag: '🇺🇸', name: 'United States' },
    { code: '+44', flag: '🇬🇧', name: 'United Kingdom' },
    { code: '+91', flag: '🇮🇳', name: 'India' },
    { code: '+61', flag: '🇦🇺', name: 'Australia' },
    { code: '+81', flag: '🇯🇵', name: 'Japan' },
    { code: '+251', flag: '🇪🇹', name: 'Ethiopia' },
    { code: '+33', flag: '🇫🇷', name: 'France' },
    { code: '+49', flag: '🇩🇪', name: 'Germany' },
    { code: '+55', flag: '🇧🇷', name: 'Brazil' },
    { code: '+34', flag: '🇪🇸', name: 'Spain' },
  ];
  const interestSuggestions = [
    'Swimming', 'Playing Football', 'Traveling', 'Music', 'Cooking', 'Reading',
    'Hiking', 'Gaming', 'Dancing', 'Photography'
  ];
  const lookingForOptions = ['Male', 'Female'];

  const pickImage = async () => {
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      aspect: [1, 1],
      allowsEditing: true,
      quality: 1,
    });
    if (!result.canceled) {
      setProfilePic(result.assets[0].uri);
    }
  };

  const toggleInterest = (item) => {
    setInterests((prev) =>
      prev.includes(item) ? prev.filter((i) => i !== item) : [...prev, item]
    );
  };

  const validatePhone = (phone) => /^\d{7,15}$/.test(phone);

  const handleSave = () => {
    if (!username || !fullName || !phone || !bio || !religion || !lookingFor || !password || !confirmPassword) {
      Alert.alert('Error', 'Please fill in all required fields.');
      return;
    }
    if (password !== confirmPassword) {
      Alert.alert('Error', 'Passwords do not match.');
      return;
    }
    if (!validatePhone(phone)) {
      Alert.alert('Error', 'Please enter a valid phone number.');
      return;
    }
    Alert.alert('Profile Saved', 'Your profile has been saved locally.');
    // You can add router.push('/Login') here if needed
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.card}>
        <Text style={styles.title}>Create Your Profile</Text>

        {/* Profile Picture */}
        <TouchableOpacity style={styles.picContainer} onPress={pickImage}>
          {profilePic ? (
            <Image source={{ uri: profilePic }} style={styles.pic} />
          ) : (
            <Text style={styles.picPlaceholder}>+ Add Photo</Text>
          )}
        </TouchableOpacity>

        {/* Username */}
        <TextInput
          style={styles.input}
          placeholder="Username"
          placeholderTextColor="#9ca3af"
          value={username}
          onChangeText={setUsername}
        />

        {/* Full Name */}
        <TextInput
          style={styles.input}
          placeholder="Full Name"
          placeholderTextColor="#9ca3af"
          value={fullName}
          onChangeText={setFullName}
        />

        {/* Phone Number with Flag */}
        <View style={{ flexDirection: 'row', marginBottom: 12 }}>
          <TouchableOpacity
            style={[styles.input, { width: 90, flexDirection: 'row', alignItems: 'center', justifyContent: 'center' }]}
            onPress={() => setShowCountryModal(true)}
          >
            <Text style={{ fontSize: 18 }}>{countryCode.flag}</Text>
            <Text style={{ color: '#fff', marginLeft: 4 }}>{countryCode.code}</Text>
          </TouchableOpacity>
          <TextInput
            style={[styles.input, { flex: 1 }]}
            placeholder="Phone Number"
            placeholderTextColor="#9ca3af"
            value={phone}
            onChangeText={setPhone}
            keyboardType="phone-pad"
          />
        </View>

        {/* Country Picker Modal */}
        <Modal visible={showCountryModal} transparent animationType="fade">
          <View style={styles.modalOverlay}>
            <View style={styles.modalContent}>
              {countryList.map((c) => (
                <TouchableOpacity
                  key={c.code}
                  style={styles.modalItem}
                  onPress={() => {
                    setCountryCode({ code: c.code, flag: c.flag });
                    setShowCountryModal(false);
                  }}
                >
                  <Text style={{ color: '#fff', fontSize: 16 }}>
                    {c.flag} {c.name} ({c.code})
                  </Text>
                </TouchableOpacity>
              ))}
              <TouchableOpacity onPress={() => setShowCountryModal(false)}>
                <Text style={{ color: '#3b82f6', marginTop: 10 }}>Cancel</Text>
              </TouchableOpacity>
            </View>
          </View>
        </Modal>

        {/* Bio */}
        <TextInput
          style={[styles.input, { height: 80 }]}
          placeholder="Write a short bio..."
          placeholderTextColor="#9ca3af"
          value={bio}
          onChangeText={setBio}
          multiline
        />

        {/* Religion Dropdown */}
        <TouchableOpacity style={styles.input} onPress={() => setShowReligionModal(true)}>
          <Text style={{ color: religion ? '#fff' : '#9ca3af' }}>
            {religion || 'Select Religion'}
          </Text>
        </TouchableOpacity>
        <Modal visible={showReligionModal} transparent animationType="fade">
          <View style={styles.modalOverlay}>
            <View style={styles.modalContent}>
              {religionsList.map((item) => (
                <TouchableOpacity
                  key={item}
                  style={styles.modalItem}
                  onPress={() => {
                    setReligion(item);
                    setShowReligionModal(false);
                  }}
                >
                  <Text style={{ color: '#fff', fontSize: 16 }}>{item}</Text>
                </TouchableOpacity>
              ))}
              <TouchableOpacity onPress={() => setShowReligionModal(false)}>
                <Text style={{ color: '#3b82f6', marginTop: 10 }}>Cancel</Text>
              </TouchableOpacity>
            </View>
          </View>
        </Modal>

        {/* Interests */}
        <Text style={styles.sectionTitle}>Select Your Interests</Text>
        <View style={styles.interestContainer}>
          {interestSuggestions.map((item) => (
            <TouchableOpacity
              key={item}
              style={[styles.interestChip, interests.includes(item) && styles.interestSelected]}
              onPress={() => toggleInterest(item)}
            >
              <Text style={{ color: interests.includes(item) ? '#fff' : '#9ca3af' }}>{item}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Looking For Dropdown */}
        <TouchableOpacity style={styles.input} onPress={() => setShowLookingForModal(true)}>
          <Text style={{ color: lookingFor ? '#fff' : '#9ca3af' }}>
            {lookingFor || 'What you prefer'}
          </Text>
        </TouchableOpacity>
        <Modal visible={showLookingForModal} transparent animationType="fade">
          <View style={styles.modalOverlay}>
            <View style={styles.modalContent}>
              {lookingForOptions.map((option) => (
                <TouchableOpacity
                  key={option}
                  style={styles.modalItem}
                  onPress={() => {
                    setLookingFor(option);
                    setShowLookingForModal(false);
                  }}
                >
                  <Text style={{ color: '#fff', fontSize: 16 }}>{option}</Text>
                </TouchableOpacity>
              ))}
              <TouchableOpacity onPress={() => setShowLookingForModal(false)}>
                <Text style={{ color: '#3b82f6', marginTop: 10 }}>Cancel</Text>
              </TouchableOpacity>
            </View>
          </View>
        </Modal>

        {/* Password */}
        <TextInput
          style={styles.input}
          placeholder="Password"
          placeholderTextColor="#9ca3af"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
        />

        {/* Confirm Password */}
        <TextInput
          style={styles.input}
          placeholder="Confirm Password"
          placeholderTextColor="#9ca3af"
          value={confirmPassword}
          onChangeText={setConfirmPassword}
          secureTextEntry
        />

        {/* Save Button */}
        <TouchableOpacity style={[styles.button, { backgroundColor: '#3b82f6' }]} onPress={handleSave}>
          <Text style={styles.buttonText}>Save Profile</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { backgroundColor: '#0f172a', padding: 15, flexGrow: 1 },
  card: { backgroundColor: '#1e293b', padding: 20, borderRadius: 15 },
  title: { color: '#fff', fontSize: 24, fontWeight: 'bold', textAlign: 'center', marginBottom: 15 },
  sectionTitle: { color: '#fff', fontSize: 16, marginBottom: 8 },
  picContainer: { alignSelf: 'center', marginBottom: 15, borderRadius: 50, overflow: 'hidden', backgroundColor: '#334155', width: 100, height: 100, alignItems: 'center', justifyContent: 'center' },
  pic: { width: 100, height: 100 },
  picPlaceholder: { color: '#9ca3af', fontSize: 14 },
  input: { backgroundColor: '#334155', color: '#fff', padding: 12, borderRadius: 8, marginBottom: 12 },
  interestContainer: { flexDirection: 'row', flexWrap: 'wrap', marginBottom: 15 },
  interestChip: { backgroundColor: '#334155', paddingHorizontal: 10, paddingVertical: 6, borderRadius: 20, margin: 4 },
  interestSelected: { backgroundColor: '#3b82f6' },
  button: { padding: 14, borderRadius: 8, marginTop: 10 },
  buttonText: { color: '#fff', textAlign: 'center', fontSize: 16, fontWeight: 'bold' },
  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.6)', justifyContent: 'center', alignItems: 'center' },
  modalContent: { backgroundColor: '#1e293b', padding: 20, borderRadius: 10, width: '80%' },
  modalItem: { paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: '#334155' },
});
