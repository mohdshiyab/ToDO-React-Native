import React, { useState } from "react";
import { View, Text, StyleSheet, KeyboardAvoidingView, Platform, TouchableOpacity } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { Input } from "../../components/Input";
import { Button } from "../../components/Button";
import { useAuthStore } from "../../store/authStore";
import { AuthStackParamList } from "../../types";
import { colors, spacing, typography } from "../../theme";

type Nav = NativeStackNavigationProp<AuthStackParamList, "Login">;

export const LoginScreen: React.FC = () => {
  const navigation = useNavigation<Nav>();
  const { login, isLoading, error } = useAuthStore();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async () => {
    try {
      await login(email.trim(), password);
    } catch {
      // error is already surfaced via the store's `error` field
    }
  };

  return (
    <KeyboardAvoidingView behavior={Platform.OS === "ios" ? "padding" : undefined} style={styles.flex}>
      <View style={styles.container}>
        <Text style={styles.brand}>TaskFlow</Text>
        <Text style={styles.tagline}>Plan better. Finish faster.</Text>

        <View style={styles.form}>
          <Text style={styles.heading}>Welcome back</Text>
          <Input label="Email" value={email} onChangeText={setEmail} autoCapitalize="none" keyboardType="email-address" placeholder="you@example.com" />
          <Input label="Password" value={password} onChangeText={setPassword} secureTextEntry placeholder="••••••••" />
          {error ? <Text style={styles.error}>{error}</Text> : null}
          <Button label="Log In" onPress={handleLogin} loading={isLoading} style={{ marginTop: spacing.sm }} />

          <TouchableOpacity onPress={() => navigation.navigate("Register")} style={styles.linkRow}>
            <Text style={styles.linkText}>
              Don't have an account? <Text style={styles.linkAccent}>Register</Text>
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  flex: { flex: 1, backgroundColor: colors.background },
  container: { flex: 1, justifyContent: "center", padding: spacing.lg },
  brand: { fontSize: 32, fontWeight: "800", color: colors.primary, textAlign: "center" },
  tagline: { fontSize: typography.size.sm, color: colors.textSecondary, textAlign: "center", marginBottom: spacing.xl },
  form: { backgroundColor: colors.surface, borderRadius: 20, padding: spacing.lg },
  heading: { fontSize: typography.size.lg, fontWeight: typography.weight.bold, marginBottom: spacing.md, color: colors.textPrimary },
  error: { color: colors.danger, fontSize: typography.size.sm, marginBottom: spacing.sm },
  linkRow: { marginTop: spacing.md, alignItems: "center" },
  linkText: { color: colors.textSecondary, fontSize: typography.size.sm },
  linkAccent: { color: colors.primary, fontWeight: typography.weight.semibold },
});
