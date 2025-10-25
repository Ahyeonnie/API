import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';

export default function App() {
  const [questions, setQuestions] = useState([]);

  useEffect(() => {
    fetch('https://opentdb.com/api.php?amount=10&category=9&difficulty=easy&type=multiple')
      .then(res => res.json())
      .then(data => setQuestions(data.results))
      .catch(err => console.error(err));
  }, []);

  const renderItem = ({ item }) => (
    <View style={styles.card}>
      <Text style={styles.question}>❓ {decodeURIComponent(item.question)}</Text>
      <Text style={styles.answer}>✅ {decodeURIComponent(item.correct_answer)}</Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.header}>🧠 Trivia Questions</Text>
      <FlatList
        data={questions}
        keyExtractor={(item, index) => index.toString()}
        renderItem={renderItem}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#007AFF', // 💙 Blue background
  },
  header: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 10,
    color: '#ffffff', // White text
  },
  card: {
    marginBottom: 15,
    padding: 15,
    backgroundColor: '#ffffff', // White card background
    borderRadius: 8,
  },
  question: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#007AFF', // Blue text inside card
  },
  answer: {
    marginTop: 5,
    fontSize: 14,
    color: '#333333',
  },
});
