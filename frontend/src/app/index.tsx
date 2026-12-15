
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  StatusBar,
} from "react-native";

import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";

export default function HomeScreen() {
  return (
    <LinearGradient
      colors={["#100B24", "#1C1238", "#090714"]}
      style={styles.container}
    >
      <StatusBar barStyle="light-content" />

      <View style={styles.content}>
        <View style={styles.logoContainer}>
          <Text style={styles.logo}>🧠</Text>
        </View>

        <Text style={styles.title}>
          BRAIN<Text style={styles.highlight}>CHALLENGE</Text>
        </Text>

        <Text style={styles.subtitle}>
          TRAIN YOUR MIND. BEAT YOUR LIMITS.
        </Text>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>
            30 DAYS. 150 GAMES.
          </Text>

          <Text style={styles.cardDescription}>
            Challenge your brain every day with
            math, memory, logic and more.
          </Text>
        </View>

        <TouchableOpacity
          style={styles.button}
          onPress={() => router.push("/login")}
          activeOpacity={0.7}
        >
          <Text style={styles.buttonText}>
            GET STARTED →
          </Text>
        </TouchableOpacity>

        <Text style={styles.footer}>
          THINK FASTER. THINK SMARTER.
        </Text>
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 28,
  },
  logoContainer: {
    width: 100,
    height: 100,
    borderRadius: 30,
    backgroundColor: "#302052",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 30,
    borderWidth: 1,
    borderColor: "#8B5CF6",
  },
  logo: {
    fontSize: 52,
  },
  title: {
    color: "#FFFFFF",
    fontSize: 32,
    fontWeight: "900",
    letterSpacing: 1,
  },
  highlight: {
    color: "#A78BFA",
  },
  subtitle: {
    color: "#A99DBD",
    fontSize: 11,
    letterSpacing: 3,
    marginTop: 12,
  },
  card: {
    width: "100%",
    backgroundColor: "#211735",
    borderRadius: 22,
    padding: 25,
    marginTop: 55,
    borderWidth: 1,
    borderColor: "#49366C",
  },
  cardTitle: {
    color: "#FFFFFF",
    fontSize: 21,
    fontWeight: "800",
    textAlign: "center",
  },
  cardDescription: {
    color: "#B8ADC9",
    fontSize: 14,
    textAlign: "center",
    lineHeight: 23,
    marginTop: 15,
  },
  button: {
    width: "100%",
    backgroundColor: "#8B5CF6",
    padding: 19,
    borderRadius: 15,
    marginTop: 30,
  },
  buttonText: {
    color: "#FFFFFF",
    textAlign: "center",
    fontSize: 15,
    fontWeight: "800",
    letterSpacing: 1,
  },
  footer: {
    color: "#76698A",
    fontSize: 10,
    letterSpacing: 2,
    marginTop: 45,
  },
});
