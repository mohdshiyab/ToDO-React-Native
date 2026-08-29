import React from "react";
import { View, Text, ActivityIndicator, StyleSheet } from "react-native";
import { colors, spacing, typography } from "../../theme";

export const SplashScreen: React.FC = () => (
  <View style={styles.container}>
    <Text style={styles.brand}>TaskFlow</Text>
    <Text style={styles.tagline}>Plan better. Finish faster.</Text>
    <ActivityIndicator size="large" color={colors.white} style={{ marginTop: spacing.xl }} />
  </View>
);

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: "center", justifyContent: "center", backgroundColor: colors.primary },
  brand: { fontSize: 36, fontWeight: "800", color: colors.white },
  tagline: { fontSize: typography.size.sm, color: colors.white, opacity: 0.85, marginTop: spacing.xs },
});
