
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  StatusBar,
} from "react-native";

import { LinearGradient } from "expo-linear-gradient";
import { useState, useCallback } from "react";
import * as SecureStore from "expo-secure-store";
import { router, type Href, useFocusEffect } from "expo-router";
import api from "../services/api";

export default function DashboardScreen() {
  // User information
  const [userName, setUserName] = useState("Brain Player");
  const [totalScore, setTotalScore] = useState(0);

  // Challenge progress
  const [completedGames, setCompletedGames] = useState(0);
  const [totalGames, setTotalGames] = useState(150);
  const [progressPercentage, setProgressPercentage] = useState(0);

  // Refresh dashboard whenever this screen comes into focus
  useFocusEffect(
    useCallback(() => {
      let isActive = true;

      const fetchDashboardData = async () => {
        try {
          const token = await SecureStore.getItemAsync("userToken");

          if (!token) {
            router.replace("/login");
            return;
          }

          const config = {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          };

          // Fetch profile and progress together
          const [profileResponse, progressResponse] = await Promise.all([
            api.get("/auth/me", config),
            api.get("/progress", config),
          ]);

          if (!isActive) return;

          // Update user information
          if (profileResponse.data.success) {
            const user = profileResponse.data.user;

            setUserName(user.name || "Brain Player");
            setTotalScore(user.totalScore ?? 0);
          }

          // Update challenge progress
          if (progressResponse.data.success) {
            const progress = progressResponse.data.progress;

            setCompletedGames(progress.completedGames ?? 0);
            setTotalGames(progress.totalGames ?? 150);
            setProgressPercentage(progress.progressPercentage ?? 0);
          }
        } catch (error: any) {
          console.log(
            "Dashboard error:",
            error.response?.data || error.message
          );
        }
      };

      fetchDashboardData();

      return () => {
        isActive = false;
      };
    }, [])
  );

  return (
    <LinearGradient
      colors={["#100B24", "#1C1238", "#090714"]}
      style={styles.container}
    >
      <StatusBar barStyle="light-content" />

      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.content}>

          {/* Header */}
          <View style={styles.header}>
            <View>
              <Text style={styles.greeting}>
                WELCOME BACK 👋
              </Text>

              <Text style={styles.username}>
                {userName}
              </Text>
            </View>

            <View style={styles.profile}>
              <Text style={styles.profileText}>
                {userName.charAt(0).toUpperCase()}
              </Text>
            </View>
          </View>

          {/* Score Card */}
          <LinearGradient
            colors={["#7C3AED", "#4C1D95"]}
            style={styles.scoreCard}
          >
            <Text style={styles.scoreLabel}>
              YOUR TOTAL SCORE
            </Text>

            <Text style={styles.score}>
              {totalScore}
            </Text>

            <Text style={styles.scoreDescription}>
              Keep playing to increase your score!
            </Text>
          </LinearGradient>

          {/* Progress */}
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>
              YOUR PROGRESS
            </Text>

            <Text style={styles.progressValue}>
              {progressPercentage}%
            </Text>
          </View>

          <View style={styles.progressCard}>
            <View style={styles.progressInfo}>
              <Text style={styles.progressText}>
                30-Day Challenge
              </Text>

              <Text style={styles.progressText}>
                {completedGames} / {totalGames} Games
              </Text>
            </View>

            <View style={styles.progressBackground}>
              <View
                style={[
                  styles.progressFill,
                  {
                    width: `${Math.min(
                      Math.max(progressPercentage, 0),
                      100
                    )}%`,
                  },
                ]}
              />
            </View>
          </View>

          {/* Today's Challenge */}
          <Text style={styles.sectionTitle}>
            TODAY'S CHALLENGE
          </Text>

          <View style={styles.challengeCard}>
            <View style={styles.challengeIcon}>
              <Text style={styles.brainIcon}>🧠</Text>
            </View>

            <View style={styles.challengeDetails}>
              <Text style={styles.challengeTitle}>
                Day 1 Challenge
              </Text>

              <Text style={styles.challengeDescription}>
                5 games • 5 categories • Test your mind
              </Text>
            </View>
          </View>

          <TouchableOpacity
            style={styles.startButton}
            activeOpacity={0.8}
           onPress={() => router.push("/calendar")}
          >
            <Text style={styles.startButtonText}>
              START CHALLENGE →
            </Text>
          </TouchableOpacity>

          {/* Categories */}
          <Text style={styles.sectionTitle}>
            TRAIN YOUR BRAIN
          </Text>

          <View style={styles.categoryGrid}>
            <View style={styles.categoryCard}>
              <Text style={styles.categoryIcon}>🔢</Text>
              <Text style={styles.categoryName}>MATH</Text>
            </View>

            <View style={styles.categoryCard}>
              <Text style={styles.categoryIcon}>🧩</Text>
              <Text style={styles.categoryName}>LOGIC</Text>
            </View>

            <View style={styles.categoryCard}>
              <Text style={styles.categoryIcon}>🧠</Text>
              <Text style={styles.categoryName}>MEMORY</Text>
            </View>

            <View style={styles.categoryCard}>
              <Text style={styles.categoryIcon}>🔤</Text>
              <Text style={styles.categoryName}>WORD</Text>
            </View>
          </View>

        </View>
      </ScrollView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    paddingHorizontal: 22,
    paddingTop: 65,
    paddingBottom: 40,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 30,
  },
  greeting: {
    color: "#A99DBD",
    fontSize: 11,
    letterSpacing: 2,
  },
  username: {
    color: "#FFFFFF",
    fontSize: 25,
    fontWeight: "900",
    marginTop: 7,
  },
  profile: {
    width: 48,
    height: 48,
    borderRadius: 16,
    backgroundColor: "#8B5CF6",
    justifyContent: "center",
    alignItems: "center",
  },
  profileText: {
    color: "#FFFFFF",
    fontWeight: "900",
    fontSize: 16,
  },
  scoreCard: {
    padding: 25,
    borderRadius: 22,
    marginBottom: 32,
  },
  scoreLabel: {
    color: "#E9D5FF",
    fontSize: 11,
    letterSpacing: 2,
    fontWeight: "700",
  },
  score: {
    color: "#FFFFFF",
    fontSize: 48,
    fontWeight: "900",
    marginTop: 8,
  },
  scoreDescription: {
    color: "#E9D5FF",
    fontSize: 12,
    marginTop: 5,
  },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 15,
  },
  sectionTitle: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "900",
    letterSpacing: 1,
    marginBottom: 15,
  },
  progressValue: {
    color: "#A78BFA",
    fontWeight: "900",
  },
  progressCard: {
    backgroundColor: "#211735",
    borderRadius: 18,
    padding: 20,
    marginBottom: 32,
    borderWidth: 1,
    borderColor: "#49366C",
  },
  progressInfo: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 15,
  },
  progressText: {
    color: "#C4B5FD",
    fontSize: 12,
  },
  progressBackground: {
    height: 9,
    backgroundColor: "#49366C",
    borderRadius: 10,
    overflow: "hidden",
  },
  progressFill: {
    height: "100%",
    backgroundColor: "#A78BFA",
  },
  challengeCard: {
    backgroundColor: "#211735",
    borderRadius: 18,
    padding: 18,
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#49366C",
  },
  challengeIcon: {
    width: 55,
    height: 55,
    backgroundColor: "#302052",
    borderRadius: 15,
    justifyContent: "center",
    alignItems: "center",
  },
  brainIcon: {
    fontSize: 30,
  },
  challengeDetails: {
    marginLeft: 15,
    flex: 1,
  },
  challengeTitle: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "800",
  },
  challengeDescription: {
    color: "#A99DBD",
    fontSize: 11,
    marginTop: 7,
  },
  startButton: {
    backgroundColor: "#8B5CF6",
    padding: 18,
    borderRadius: 15,
    marginTop: 18,
    marginBottom: 35,
  },
  startButtonText: {
    color: "#FFFFFF",
    textAlign: "center",
    fontWeight: "900",
    letterSpacing: 1,
  },
  categoryGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },
  categoryCard: {
    width: "48%",
    backgroundColor: "#211735",
    borderRadius: 16,
    padding: 20,
    alignItems: "center",
    marginBottom: 14,
    borderWidth: 1,
    borderColor: "#49366C",
  },
  categoryIcon: {
    fontSize: 30,
  },
  categoryName: {
    color: "#FFFFFF",
    fontWeight: "800",
    fontSize: 12,
    marginTop: 12,
    letterSpacing: 1,
  },
});
