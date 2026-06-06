import { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import axios from 'axios';

export default function HomeScreen() {
  const [jogos, setJogos] = useState([]);

  useEffect(() => {
    axios
      .get('http://localhost:3000/jogos')
      .then((response) => {
        setJogos(response.data);
      })
      .catch((error) => {
        console.log(error);
      });
  }, []);

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.titulo}>🏆 Copa do Mundo 2026</Text>

      {jogos.map((jogo: any) => (
        <View key={jogo.id} style={styles.card}>
          <Text style={styles.jogo}>
            {jogo.time_casa} {jogo.gols_casa} x {jogo.gols_fora} {jogo.time_fora}
          </Text>

          <Text style={styles.status}>{jogo.status}</Text>
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },

  titulo: {
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
  },

  card: {
    backgroundColor: '#f2f2f2',
    padding: 15,
    marginBottom: 10,
    borderRadius: 10,
  },

  jogo: {
    fontSize: 20,
    fontWeight: 'bold',
  },

  status: {
    marginTop: 5,
    fontSize: 14,
  },
});