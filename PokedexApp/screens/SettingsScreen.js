import React from "react";
import { View, Text, StyleSheet, SafeAreaView } from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function SettingsScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <Ionicons name="settings-outline" size={40} color="#EF5350" />
      <Text style={styles.title}>Settings</Text>
      <Text style={styles.body}>App settings will appear here.</Text>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#FFFFFF",
    paddingHorizontal: 24,
  },
  title: {
    fontSize: 20,
    fontWeight: "700",
    color: "#212121",
    marginTop: 12,
  },
  body: {
    fontSize: 14,
    color: "#9E9E9E",
    marginTop: 6,
  },
});
