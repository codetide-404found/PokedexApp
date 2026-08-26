import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  Image,
  StyleSheet,
  ActivityIndicator,
  SafeAreaView,
  ScrollView,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { POKEAPI_BASE, getArtworkUrl } from "../utils/pokeapi";

export default function DetailsScreen({ route }) {
  const { name } = route.params;

  const [details, setDetails] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchDetails();
  }, [name]);

  async function fetchDetails() {
    try {
      setLoading(true);
      setError(null);

      const response = await fetch(`${POKEAPI_BASE}/pokemon/${name}`);
      if (!response.ok) {
        throw new Error("Failed to fetch Pokemon details");
      }
      const data = await response.json();
      setDetails(data);
    } catch (err) {
      setError("Couldn't load details for this Pokemon. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  if (loading) {
    return (
      <SafeAreaView style={styles.centered}>
        <ActivityIndicator size="large" color="#EF5350" />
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

  const heightInMeters = (details.height / 10).toFixed(1);
  const weightInKg = (details.weight / 10).toFixed(1);

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.number}>#{String(details.id).padStart(3, "0")}</Text>
        <Image
          source={{ uri: getArtworkUrl(details.id) }}
          style={styles.image}
          resizeMode="contain"
        />
        <Text style={styles.name}>{details.name}</Text>

        <View style={styles.typeRow}>
          {details.types.map((t) => (
            <View key={t.type.name} style={styles.typeBadge}>
              <Text style={styles.typeText}>{t.type.name}</Text>
            </View>
          ))}
        </View>

        <View style={styles.statsRow}>
          <View style={styles.statBox}>
            <Text style={styles.statLabel}>Height</Text>
            <Text style={styles.statValue}>{heightInMeters} m</Text>
          </View>
          <View style={styles.statBox}>
            <Text style={styles.statLabel}>Weight</Text>
            <Text style={styles.statValue}>{weightInKg} kg</Text>
          </View>
        </View>
      </ScrollView>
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
  errorText: {
    marginTop: 12,
    color: "#616161",
    textAlign: "center",
  },
  content: {
    alignItems: "center",
    paddingVertical: 24,
    paddingHorizontal: 20,
  },
  number: {
    fontSize: 14,
    color: "#9E9E9E",
  },
  image: {
    width: 180,
    height: 180,
    marginVertical: 8,
  },
  name: {
    fontSize: 26,
    fontWeight: "700",
    color: "#212121",
    textTransform: "capitalize",
    marginBottom: 12,
  },
  typeRow: {
    flexDirection: "row",
    marginBottom: 24,
  },
  typeBadge: {
    backgroundColor: "#EF5350",
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 6,
    marginHorizontal: 4,
  },
  typeText: {
    color: "#FFFFFF",
    fontWeight: "600",
    textTransform: "capitalize",
  },
  statsRow: {
    flexDirection: "row",
    width: "100%",
    justifyContent: "space-around",
  },
  statBox: {
    backgroundColor: "#F5F5F5",
    borderRadius: 12,
    paddingVertical: 16,
    paddingHorizontal: 24,
    alignItems: "center",
    minWidth: 120,
  },
  statLabel: {
    fontSize: 13,
    color: "#9E9E9E",
    marginBottom: 4,
  },
  statValue: {
    fontSize: 18,
    fontWeight: "700",
    color: "#212121",
  },
});
