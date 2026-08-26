import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  ActivityIndicator,
  SafeAreaView,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import PokemonCard from "../components/PokemonCard";
import { POKEAPI_BASE, getIdFromUrl, getArtworkUrl } from "../utils/pokeapi";

const PAGE_LIMIT = 20;

export default function HomeScreen({ navigation }) {
  const [pokemonList, setPokemonList] = useState([]);
  const [favourites, setFavourites] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchPokemon();
  }, []);

  async function fetchPokemon() {
    try {
      setLoading(true);
      setError(null);

      const response = await fetch(`${POKEAPI_BASE}/pokemon?limit=${PAGE_LIMIT}`);
      if (!response.ok) {
        throw new Error("Failed to fetch Pokemon list");
      }
      const data = await response.json();

      const formatted = data.results.map((item) => {
        const id = getIdFromUrl(item.url);
        return {
          id,
          name: item.name,
          image: getArtworkUrl(id),
        };
      });

      setPokemonList(formatted);
    } catch (err) {
      setError("Something went wrong while loading Pokemon. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  function toggleFavourite(id) {
    setFavourites((prev) => ({ ...prev, [id]: !prev[id] }));
  }

  if (loading) {
    return (
      <SafeAreaView style={styles.centered}>
        <ActivityIndicator size="large" color="#EF5350" />
        <Text style={styles.loadingText}>Loading Pokemon...</Text>
      </SafeAreaView>
    );
  }

  if (error) {
    return (
      <SafeAreaView style={styles.centered}>
        <Ionicons name="alert-circle-outline" size={40} color="#EF5350" />
        <Text style={styles.errorText}>{error}</Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Pokedex</Text>
      </View>
      <FlatList
        data={pokemonList}
        keyExtractor={(item) => item.id}
        numColumns={2}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => (
          <PokemonCard
            name={item.name}
            image={item.image}
            number={item.id}
            isFavourite={!!favourites[item.id]}
            onToggleFavourite={() => toggleFavourite(item.id)}
            onPress={() => navigation.navigate("Details", { name: item.name })}
          />
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },
  centered: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    paddingHorizontal: 24,
  },
  loadingText: {
    marginTop: 12,
    color: "#616161",
  },
  errorText: {
    marginTop: 12,
    color: "#616161",
    textAlign: "center",
  },
  header: {
    paddingHorizontal: 16,
    paddingTop: 8,
    paddingBottom: 4,
  },
  headerTitle: {
    fontSize: 26,
    fontWeight: "700",
    color: "#212121",
  },
  list: {
    paddingHorizontal: 8,
    paddingBottom: 16,
  },
});
