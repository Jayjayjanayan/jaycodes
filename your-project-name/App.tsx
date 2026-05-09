import React, { useState } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, Dimensions } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { StatusBar } from 'expo-status-bar';

const { width } = Dimensions.get('window');

const GRAMMAR_DATA = [
  {
    rule: "Present Perfect",
    formula: "Subject + have/has + Past Participle",
    usage: "Unspecified time, life experience, or ongoing states.",
    example: "I have visited Tokyo.",
    color: ['#4c669f', '#3b5998', '#192f6a']
  },
  {
    rule: "Past Simple",
    formula: "Subject + Verb-ed (or irregular)",
    usage: "Finished actions at a specific time in the past.",
    example: "I visited Tokyo in 2022.",
    color: ['#ff9966', '#ff5e62']
  }
];

export default function App() {
  const [index, setIndex] = useState(0);

  const toggleRule = () => {
    setIndex((prev) => (prev === 0 ? 1 : 0));
  };

  const current = GRAMMAR_DATA[index];

  return (
    <View style={styles.container}>
      <StatusBar style="light" />
      
      <LinearGradient colors={current.color} style={styles.card}>
        <Text style={styles.label}>Grammar Point</Text>
        <Text style={styles.title}>{current.rule}</Text>
        
        <View style={styles.divider} />

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Structure</Text>
          <Text style={styles.text}>{current.formula}</Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>When to use</Text>
          <Text style={styles.text}>{current.usage}</Text>
        </View>

        <View style={styles.exampleBox}>
          <Text style={styles.exampleText}>"{current.example}"</Text>
        </View>
      </LinearGradient>

      <TouchableOpacity style={styles.button} onPress={toggleRule}>
        <Text style={styles.buttonText}>Switch to {index === 0 ? "Past Simple" : "Present Perfect"}</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f0f2f5',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  card: {
    width: width * 0.85,
    borderRadius: 25,
    padding: 30,
    elevation: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
  },
  label: {
    color: 'rgba(255,255,255,0.7)',
    fontSize: 12,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 1.2,
  },
  title: {
    color: '#fff',
    fontSize: 32,
    fontWeight: '800',
    marginBottom: 10,
  },
  divider: {
    height: 2,
    backgroundColor: 'rgba(255,255,255,0.2)',
    marginVertical: 20,
  },
  section: {
    marginBottom: 20,
  },
  sectionTitle: {
    color: 'rgba(255,255,255,0.8)',
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 5,
  },
  text: {
    color: '#fff',
    fontSize: 18,
    lineHeight: 24,
  },
  exampleBox: {
    backgroundColor: 'rgba(255,255,255,0.15)',
    padding: 15,
    borderRadius: 12,
    marginTop: 10,
  },
  exampleText: {
    color: '#fff',
    fontStyle: 'italic',
    fontSize: 16,
    textAlign: 'center',
  },
  button: {
    marginTop: 40,
    backgroundColor: '#192f6a',
    paddingVertical: 15,
    paddingHorizontal: 30,
    borderRadius: 50,
  },
  buttonText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 16,
  },
});