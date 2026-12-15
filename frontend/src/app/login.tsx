
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Alert,
  ActivityIndicator,
} from "react-native";

import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";
import { useState } from "react";
import * as SecureStore from "expo-secure-store";
import api from "../services/api";

export default function LoginScreen() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    if (!email.trim() || !password) {
      Alert.alert("Error", "Please enter email and password.");
      return;
    }

    try {
      setLoading(true);

      const response = await api.post("/auth/login", {
        email: email.trim().toLowerCase(),
        password,
      });

      if (response.data.success && response.data.token) {
        await SecureStore.setItemAsync(
          "userToken",
          response.data.token
        );

       Alert.alert(
  "Login Successful",
  "Welcome to Brain Challenge!",
  [
    {
      text: "Continue",
      onPress: () => router.replace("/dashboard"),
    },
  ]
);
      } else {
        Alert.alert(
          "Login Failed",
          response.data.message || "Invalid login details."
        );
      }
    } catch (error: any) {
      console.log(
        "Login error:",
        error.response?.data || error.message
      );

      Alert.alert(
        "Login Failed",
        error.response?.data?.message ||
          "Unable to connect to the server."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <LinearGradient
      colors={["#100B24", "#1C1238", "#090714"]}
      style={styles.container}
    >
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : undefined}
        style={{ flex: 1 }}
      >
        <ScrollView
          contentContainerStyle={styles.content}
          keyboardShouldPersistTaps="handled"
        >
          <Text style={styles.logo}>🧠</Text>

          <Text style={styles.title}>
            Welcome{"\n"}
            <Text style={styles.highlight}>Back!</Text>
          </Text>

          <Text style={styles.subtitle}>
            LOGIN TO CONTINUE YOUR CHALLENGE
          </Text>

          <View style={styles.form}>
            <Text style={styles.label}>EMAIL ADDRESS</Text>

            <TextInput
              style={styles.input}
              placeholder="Enter your email"
              placeholderTextColor="#81758F"
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
              autoCorrect={false}
            />

            <Text style={styles.label}>PASSWORD</Text>

            <TextInput
              style={styles.input}
              placeholder="Enter your password"
              placeholderTextColor="#81758F"
              value={password}
              onChangeText={setPassword}
              secureTextEntry
            />

            <TouchableOpacity
              style={[
                styles.button,
                loading && styles.disabledButton,
              ]}
              onPress={handleLogin}
              disabled={loading}
            >
              {loading ? (
                <ActivityIndicator color="#FFFFFF" />
              ) : (
                <Text style={styles.buttonText}>
                  LOGIN →
                </Text>
              )}
            </TouchableOpacity>

            <View style={styles.registerRow}>
              <Text style={styles.registerText}>
                Don't have an account?{" "}
              </Text>

              <TouchableOpacity
                onPress={() => router.push("/register")}
              >
                <Text style={styles.registerLink}>
                  Register
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flexGrow: 1,
    justifyContent: "center",
    paddingHorizontal: 28,
    paddingVertical: 40,
  },
  logo: {
    fontSize: 55,
    textAlign: "center",
    marginBottom: 25,
  },
  title: {
    color: "#FFFFFF",
    fontSize: 42,
    fontWeight: "900",
    textAlign: "center",
  },
  highlight: {
    color: "#A78BFA",
  },
  subtitle: {
    color: "#A99DBD",
    fontSize: 10,
    letterSpacing: 2,
    textAlign: "center",
    marginTop: 15,
    marginBottom: 45,
  },
  form: {
    width: "100%",
  },
  label: {
    color: "#C4B5FD",
    fontSize: 11,
    fontWeight: "700",
    letterSpacing: 1,
    marginBottom: 10,
    marginTop: 20,
  },
  input: {
    backgroundColor: "#211735",
    borderWidth: 1,
    borderColor: "#49366C",
    borderRadius: 13,
    padding: 17,
    color: "#FFFFFF",
    fontSize: 15,
  },
  button: {
    backgroundColor: "#8B5CF6",
    padding: 19,
    borderRadius: 14,
    marginTop: 35,
  },
  disabledButton: {
    opacity: 0.6,
  },
  buttonText: {
    color: "#FFFFFF",
    textAlign: "center",
    fontSize: 15,
    fontWeight: "900",
    letterSpacing: 1,
  },
  registerRow: {
    flexDirection: "row",
    justifyContent: "center",
    marginTop: 28,
  },
  registerText: {
    color: "#A99DBD",
    fontSize: 13,
  },
  registerLink: {
    color: "#A78BFA",
    fontSize: 13,
    fontWeight: "800",
  },
});
