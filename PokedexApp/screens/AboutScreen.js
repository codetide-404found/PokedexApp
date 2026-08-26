import React from "react";
import { View, Text, StyleSheet, SafeAreaView, Image } from "react-native";

export default function AboutScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <Image
          source={{
            uri: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/25.png",
          }}
          style={styles.image}
          resizeMode="contain"
        />
        <Text style={styles.title}>About Pokedex App</Text>
        <Text style={styles.body}>
          This app was built for DCIT 324: Mobile Application Development. It
          uses React Native with Expo, React Navigation for multi screen
          navigation, and live data from PokeAPI to browse Pokemon.
        </Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },
  content: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 32,
  },
  image: {
    width: 120,
    height: 120,
    marginBottom: 16,
  },
  title: {
    fontSize: 22,
    fontWeight: "700",
    color: "#212121",
    marginBottom: 12,
  },
  body: {
    fontSize: 15,
    color: "#616161",
    textAlign: "center",
    lineHeight: 22,
  },
});
