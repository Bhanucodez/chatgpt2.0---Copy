import React, { useState } from "react";
import { View, Text, StyleSheet, TouchableOpacity, TextInput } from "react-native";
import { LinearGradient } from 'expo-linear-gradient';


export default function Home({navigation}) {
    const [name, setName] = useState("");

    return (
        <LinearGradient
  colors={['cyan', 'orange']}
  start={{ x: 0, y: 0 }}
  end={{ x: 1, y: 0 }}
  style={styles.container}
>
  <View style={styles.container}>
          <Text style={styles.Title}>Welcome to ChatGpt 2.0</Text>
          <TextInput 
            style={styles.name} 
            placeholder="Enter your name..." 
            value={name}
            onChangeText={setName}
          />
          <TouchableOpacity style={styles.button} onPress={() => navigation.navigate('Chat', { name })}>
            <Text>Get Started!</Text>
          </TouchableOpacity>
        </View>
</LinearGradient>

      );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    
    alignItems: 'center',
    justifyContent: 'center',
  },
  Title:{
    fontSize: 25,
    fontWeight: 'bold',
  },
  button:{
    backgroundColor: '#fe0404ff',
    padding: 10,
    borderRadius: 30,
    
  },
  name:{
    width: 200,
    height: 40,
    borderColor: 'black',
    borderWidth: 3,
    marginTop: 20,
    paddingLeft: 10,
    borderRadius: 30,
  },
});
