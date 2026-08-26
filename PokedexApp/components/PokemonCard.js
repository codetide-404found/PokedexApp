import React from "react";
import { View, Text, Image, StyleSheet, TouchableOpacity, Pressable } from "react-native";
import { Ionicons } from "@expo/vector-icons";

/**
 * Reusable Pokemon card.
 *
 * Props:
 * - name: string
 * - image: string (uri)
 * - number: number | string (pokedex id)
 * - isFavourite: boolean
 * - onToggleFavourite: () => void
 * - onPress: () => void
 */
export default function PokemonCard({ name, image, number, isFavourite, onToggleFavourite, onPress }) {
  const paddedNumber = String(number).padStart(3, "0");

  return (
    <Pressable style={styles.card} onPress={onPress}>
      <TouchableOpacity
        style={styles.favouriteButton}
        onPress={onToggleFavourite}
        hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
      >
        <Ionicons
          name={isFavourite ? "heart" : "heart-outline"}
          size={20}
          color={isFavourite ? "#EF5350" : "#9E9E9E"}
        />
      </TouchableOpacity>

      <Image source={{ uri: image }} style={styles.image} resizeMode="contain" />

      <Text style={styles.number}>#{paddedNumber}</Text>
      <Text style={styles.name}>{name}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    backgroundColor: "#F5F5F5",
    borderRadius: 16,
    margin: 8,
    padding: 12,
    alignItems: "center",
    minHeight: 150,
  },
  favouriteButton: {
    position: "absolute",
    top: 10,
    right: 10,
    zIndex: 1,
  },
  image: {
    width: 80,
    height: 80,
    marginTop: 8,
    marginBottom: 8,
  },
  number: {
    fontSize: 12,
    color: "#9E9E9E",
  },
  name: {
    fontSize: 15,
    fontWeight: "600",
    color: "#212121",
    textTransform: "capitalize",
  },
});
