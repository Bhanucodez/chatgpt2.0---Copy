import React, { useEffect, useRef, useState } from "react";
import { View, Text, StyleSheet, TextInput, Animated, TouchableOpacity } from "react-native";
import { LinearGradient } from 'expo-linear-gradient';

export default function Chat({ route }) {
  // Sanitize incoming param
  const rawName = route?.params?.name;
  const name = typeof rawName === 'string' ? rawName : 'Guest';

  const [message, setMessage] = useState('');
  const glowAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const animation = Animated.loop(
      Animated.sequence([
        Animated.timing(glowAnim, {
          toValue: 1,
          duration: 1500,
          useNativeDriver: false, // ✅ boolean literal
        }),
        Animated.timing(glowAnim, {
          toValue: 0,
          duration: 1500,
          useNativeDriver: false, // ✅ boolean literal
        }),
      ]),
      { iterations: 1 }
    );

    animation.start(() => {
      glowAnim.setValue(0);
    });
  }, [glowAnim]);

  const borderColor = glowAnim.interpolate({
    inputRange: [0, 0.2, 0.4, 0.6, 0.8, 1],
    outputRange: [
      'transparent',
      '#FF7F00',
      '#FFFF00',
      '#00FF00',
      '#0000FF',
      '#8B00FF',
    ],
  });

  const sendMessage = async () => {
    if (!message.trim()) return;

    try {
      const response = await fetch('https://your-api-endpoint.com/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message }),
      });

      const data = await response.json();
      console.log('API response:', data);
      setMessage('');
    } catch (error) {
      console.error('Error sending message:', error);
    }
  };

  return (
    <LinearGradient
      colors={['#FF8C00', '#8A2BE2']}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 0 }}
      style={styles.container}
    >
      <Text style={styles.greeting}>Hello {name}!</Text>

      <Animated.View style={[styles.inputRow, { borderColor }]}>
        <TextInput
          style={styles.input}
          placeholder="Ask anything..."
          placeholderTextColor="#888"
          value={message}
          onChangeText={setMessage}
        />
        <TouchableOpacity style={styles.sendButton} onPress={sendMessage}>
          <Text style={styles.sendText}>Send</Text>
        </TouchableOpacity>
      </Animated.View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  greeting: {
    fontSize: 24,
    color: 'white',
    fontWeight: 'bold',
    marginBottom: 20,
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 3,
    borderRadius: 12,
    padding: 2,
    width: '100%',
    borderColor: 'transparent',
  },
  input: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 12,
    borderRadius: 10,
    fontSize: 16,
  },
  sendButton: {
    backgroundColor: '#8A2BE2',
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 10,
    marginLeft: 8,
  },
  sendText: {
    color: '#fff',
    fontWeight: 'bold',
  },
});
