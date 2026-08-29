import React, { useState } from "react";
import { View, Text, StyleSheet, KeyboardAvoidingView, Platform, TouchableOpacity } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { Input } from "../../components/Input";
import { Button } from "../../components/Button";
import { useAuthStore } from "../../store/authStore";
import { AuthStackParamList } from "../../types";
import { colors, spacing, typography } from "../../theme";

type Nav = NativeStackNavigationProp<AuthStackParamList, "Register">;

export const RegisterScreen: React.FC = () => {
  const navigation = useNavigation<Nav>();
  const { register, isLoading, error } = useAuthStore();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleRegister = async () => {
    try {
      await register(name.trim(), email.trim(), password);
    } catch {
      // error surfaced via store
    }
  };

  return (
    <KeyboardAvoidingView behavior={Platform.OS === "ios" ? "padding" : undefined} style={styles.flex}>
      <View style={styles.container}>
        <Text style={styles.brand}>TaskFlow</Text>
        <Text style={styles.tagline}>Plan better. Finish faster.</Text>

        <View style={styles.form}>
          <Text style={styles.heading}>Create your account</Text>
          <Input label="Name" value={name} onChangeText={setName} placeholder="Your name" />
          <Input label="Email" value={email} onChangeText={setEmail} autoCapitalize="none" keyboardType="email-address" placeholder="you@example.com" />
          <Input label="Password" value={password} onChangeText={setPassword} secureTextEntry placeholder="At least 6 characters" />
          {error ? <Text style={styles.error}>{error}</Text> : null}
          <Button label="Register" onPress={handleRegister} loading={isLoading} style={{ marginTop: spacing.sm }} />

          <TouchableOpacity onPress={() => navigation.navigate("Login")} style={styles.linkRow}>
            <Text style={styles.linkText}>
              Already have an account? <Text style={styles.linkAccent}>Log in</Text>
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
