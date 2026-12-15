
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
import api from "../services/api";

export default function RegisterScreen() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleRegister = async () => {
    if (!name.trim() || !email.trim() || !password) {
      Alert.alert("Error", "Please fill in all fields.");
      return;
    }

    if (password.length < 6) {
      Alert.alert("Error", "Password must be at least 6 characters.");
      return;
    }

    try {
      setLoading(true);

      const response = await api.post("/auth/register", {
        name: name.trim(),
        email: email.trim().toLowerCase(),
        password,
      });

      if (response.data.success) {
        Alert.alert(
          "Success",
          "Account created successfully!",
          [
            {
              text: "Continue",
              onPress: () => router.replace("/login"),
            },
          ]
        );
      } else {
        Alert.alert(
          "Registration Failed",
          response.data.message || "Unable to create account."
        );
      }
    } catch (error: any) {
      console.log(
        "Registration error:",
        error.response?.data || error.message
      );

      Alert.alert(
        "Registration Failed",
        error.response?.data?.message ||
          "Something went wrong. Please try again."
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
            Create{"\n"}
            <Text style={styles.highlight}>Account</Text>
          </Text>

          <Text style={styles.subtitle}>
            START YOUR 30-DAY BRAIN CHALLENGE
          </Text>

          <View style={styles.form}>
            <Text style={styles.label}>FULL NAME</Text>

            <TextInput
              style={styles.input}
              placeholder="Enter your name"
              placeholderTextColor="#81758F"
              value={name}
              onChangeText={setName}
              autoCapitalize="words"
            />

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
              placeholder="Create a password"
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
              onPress={handleRegister}
              disabled={loading}
            >
              {loading ? (
                <ActivityIndicator color="#FFFFFF" />
              ) : (
                <Text style={styles.buttonText}>
                  CREATE ACCOUNT →
                </Text>
              )}
            </TouchableOpacity>

            <View style={styles.loginRow}>
              <Text style={styles.loginText}>
                Already have an account?{" "}
              </Text>

              <TouchableOpacity
                onPress={() => router.push("/login")}
              >
                <Text style={styles.loginLink}>Login</Text>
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
    marginBottom: 35,
  },
  form: {
    width: "100%",
  },
  label: {
    color: "#C4B5FD",
    fontSize: 11,
    fontWeight: "700",
    letterSpacing: 1,
    marginTop: 18,
    marginBottom: 10,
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
    marginTop: 30,
  },
  disabledButton: {
    opacity: 0.6,
  },
  buttonText: {
    color: "#FFFFFF",
    textAlign: "center",
    fontSize: 14,
    fontWeight: "900",
  },
  loginRow: {
    flexDirection: "row",
    justifyContent: "center",
    marginTop: 25,
  },
  loginText: {
    color: "#A99DBD",
    fontSize: 13,
  },
  loginLink: {
    color: "#A78BFA",
    fontSize: 13,
    fontWeight: "800",
  },
});
