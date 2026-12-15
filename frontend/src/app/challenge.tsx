
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  StatusBar,
  ActivityIndicator,
  Alert,
} from "react-native";

import { LinearGradient } from "expo-linear-gradient";
import { useState, useCallback } from "react";
import {
  router,
  useFocusEffect,
  useLocalSearchParams,
} from "expo-router";
import * as SecureStore from "expo-secure-store";
import api from "../services/api";

type Game = {
  id: string;
  category: string;
  question: string;
  options: {
    label: string;
    text: string;
  }[];
  timer: number;
};

type GameAttempt = {
  dayNumber: number;
  category: string;
  status: string;
  score: number;
  isCorrect: boolean;
};

export default function ChallengeScreen() {
  const [games, setGames] = useState<Game[]>([]);
  const [history, setHistory] = useState<GameAttempt[]>([]);
  const [loading, setLoading] = useState(true);

  const { dayNumber } = useLocalSearchParams<{
    dayNumber: string;
  }>();

  const currentDay = Number(dayNumber || "1");

  // Fetch selected day's challenge and history
  useFocusEffect(
    useCallback(() => {
      let isActive = true;

      const fetchChallenge = async () => {
        try {
          setLoading(true);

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

          const [challengeResponse, historyResponse] =
            await Promise.all([
              api.get(`/challenges/day/${currentDay}`, config),
              api.get("/games/history", config),
            ]);

          if (!isActive) return;

          if (challengeResponse.data.success) {
            setGames(challengeResponse.data.games);
          }

          if (historyResponse.data.success) {
            setHistory(historyResponse.data.history);
          }
        } catch (error: any) {
          console.log(
            "Challenge error:",
            error.response?.data || error.message
          );

          Alert.alert(
            "Error",
            "Unable to load your challenge."
          );
        } finally {
          if (isActive) {
            setLoading(false);
          }
        }
      };

      fetchChallenge();

      return () => {
        isActive = false;
      };
    }, [currentDay])
  );

  // Find an attempt only for the selected day and game
  const getGameAttempt = (game: Game) => {
    return history.find(
      (attempt) =>
        attempt.dayNumber === currentDay &&
        attempt.category.toLowerCase() ===
          game.category.toLowerCase()
    );
  };

  // Count submitted games, correct or incorrect
  const completedGames = games.filter((game) => {
    return getGameAttempt(game)?.status === "completed";
  }).length;

  const totalGames = games.length;

  const progressPercentage =
    totalGames > 0
      ? Math.round((completedGames / totalGames) * 100)
      : 0;

  const isDayCompleted =
    totalGames > 0 && completedGames === totalGames;

  const getCategoryIcon = (category: string) => {
    const icons: Record<string, string> = {
      math: "🔢",
      memory: "🧠",
      logic: "🧩",
      pattern: "🔷",
      word: "🔤",
    };

    return icons[category.toLowerCase()] || "🎯";
  };

  if (loading) {
    return (
      <LinearGradient
        colors={["#100B24", "#1C1238", "#090714"]}
        style={styles.loadingContainer}
      >
        <ActivityIndicator size="large" color="#A78BFA" />

        <Text style={styles.loadingText}>
          Loading your challenge...
        </Text>
      </LinearGradient>
    );
  }

  return (
    <LinearGradient
      colors={["#100B24", "#1C1238", "#090714"]}
      style={styles.container}
    >
      <StatusBar barStyle="light-content" />

      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.content}>
          {/* Header */}
          <TouchableOpacity
            onPress={() => router.replace("/dashboard")}
            style={styles.backButton}
          >
            <Text style={styles.backText}>← Back</Text>
          </TouchableOpacity>

          <Text style={styles.dayLabel}>
            30-DAY BRAIN CHALLENGE
          </Text>

          <Text style={styles.title}>
            DAY {currentDay}
          </Text>

          <Text style={styles.subtitle}>
            Five games. One smarter you.
          </Text>

          {/* Progress Summary */}
          <View style={styles.summaryCard}>
            {isDayCompleted ? (
              <>
                <Text style={styles.completedEmoji}>🏆</Text>

                <Text style={styles.completedTitle}>
                  DAY {currentDay} COMPLETED!
                </Text>
              </>
            ) : (
              <>
                <Text style={styles.summaryNumber}>
                  {completedGames}/{totalGames}
                </Text>

                <Text style={styles.summaryText}>
                  GAMES COMPLETED
                </Text>
              </>
            )}

            <View style={styles.progressBackground}>
              <View
                style={[
                  styles.progressFill,
                  { width: `${progressPercentage}%` },
                ]}
              />
            </View>

            <Text style={styles.progressText}>
              {progressPercentage}% COMPLETE
            </Text>
          </View>

          {/* Games */}
          <Text style={styles.sectionTitle}>
            DAY {currentDay} GAMES
          </Text>

          {games.map((game, index) => {
            const attempt = getGameAttempt(game);

            const isCompleted =
              attempt?.status === "completed";

            const isCorrect =
              isCompleted && attempt?.isCorrect === true;

            const isIncorrect =
              isCompleted && attempt?.isCorrect === false;

            const isExpired =
              attempt?.status === "expired";

            const isStarted =
              attempt?.status === "started";

            return (
              <View
                key={game.id}
                style={[
                  styles.gameCard,
                  isCorrect && styles.completedGameCard,
                  isIncorrect && styles.incorrectGameCard,
                ]}
              >
                {/* Game Header */}
                <View style={styles.gameHeader}>
                  <View style={styles.gameIcon}>
                    <Text style={styles.iconText}>
                      {getCategoryIcon(game.category)}
                    </Text>
                  </View>

                  <View style={styles.gameInfo}>
                    <Text style={styles.gameNumber}>
                      GAME {index + 1}
                    </Text>

                    <Text style={styles.category}>
                      {game.category.toUpperCase()}
                    </Text>
                  </View>

                  <View style={styles.timerBadge}>
                    <Text style={styles.timerText}>
                      ⏱ {game.timer}s
                    </Text>
                  </View>
                </View>

                {/* Question */}
                <Text style={styles.question}>
                  {game.question}
                </Text>

                {/* Options */}
                <View style={styles.optionsContainer}>
                  {game.options.map((option) => (
                    <View
                      key={option.label}
                      style={styles.option}
                    >
                      <Text style={styles.optionLabel}>
                        {option.label}
                      </Text>

                      <Text style={styles.optionText}>
                        {option.text}
                      </Text>
                    </View>
                  ))}
                </View>

                {/* Game Status */}
                {isCorrect ? (
                  <View style={styles.completedButton}>
                    <Text style={styles.completedButtonText}>
                      ✓ CORRECT • {attempt?.score ?? 0} POINTS
                    </Text>
                  </View>
                ) : isIncorrect ? (
                  <View style={styles.incorrectButton}>
                    <Text style={styles.incorrectButtonText}>
                      ✕ INCORRECT • 0 POINTS
                    </Text>
                  </View>
                ) : isExpired ? (
                  <View style={styles.expiredButton}>
                    <Text style={styles.expiredButtonText}>
                      TIME EXPIRED
                    </Text>
                  </View>
                ) : isStarted ? (
                  <View style={styles.expiredButton}>
                    <Text style={styles.expiredButtonText}>
                      ALREADY STARTED
                    </Text>
                  </View>
                ) : (
                  <TouchableOpacity
                    style={styles.playButton}
                    activeOpacity={0.8}
                    onPress={() =>
                      router.push({
                        pathname: "/game",
                        params: {
                          gameId: game.id,
                          dayNumber: String(currentDay),
                        },
                      })
                    }
                  >
                    <Text style={styles.playButtonText}>
                      START GAME →
                    </Text>
                  </TouchableOpacity>
                )}
              </View>
            );
          })}

          {/* Day Completion Message */}
          {isDayCompleted && (
            <View style={styles.dayCompleteCard}>
              <Text style={styles.dayCompleteTitle}>
                AMAZING WORK! 🎉
              </Text>

              <Text style={styles.dayCompleteDescription}>
                You have completed all five games of Day {currentDay}.
                Your brain challenge journey continues!
              </Text>
            </View>
          )}
        </View>
      </ScrollView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  loadingText: {
    color: "#FFFFFF",
    marginTop: 15,
  },
  content: {
    paddingHorizontal: 22,
    paddingTop: 60,
    paddingBottom: 40,
  },
  backButton: {
    marginBottom: 30,
  },
  backText: {
    color: "#A78BFA",
    fontSize: 15,
    fontWeight: "700",
  },
  dayLabel: {
    color: "#A78BFA",
    fontSize: 11,
    letterSpacing: 3,
    fontWeight: "800",
  },
  title: {
    color: "#FFFFFF",
    fontSize: 42,
    fontWeight: "900",
    marginTop: 8,
  },
  subtitle: {
    color: "#A99DBD",
    fontSize: 14,
    marginTop: 8,
  },
  summaryCard: {
    backgroundColor: "#302052",
    borderRadius: 18,
    padding: 20,
    marginTop: 30,
    marginBottom: 35,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#8B5CF6",
  },
  summaryNumber: {
    color: "#FFFFFF",
    fontSize: 35,
    fontWeight: "900",
  },
  summaryText: {
    color: "#C4B5FD",
    fontSize: 11,
    letterSpacing: 2,
    marginTop: 5,
  },
  completedEmoji: {
    fontSize: 40,
  },
  completedTitle: {
    color: "#86EFAC",
    fontSize: 21,
    fontWeight: "900",
    marginTop: 8,
  },
  progressBackground: {
    width: "100%",
    height: 9,
    backgroundColor: "#49366C",
    borderRadius: 10,
    overflow: "hidden",
    marginTop: 20,
  },
  progressFill: {
    height: "100%",
    backgroundColor: "#86EFAC",
    borderRadius: 10,
  },
  progressText: {
    color: "#C4B5FD",
    fontSize: 10,
    fontWeight: "800",
    marginTop: 10,
    letterSpacing: 1,
  },
  sectionTitle: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "900",
    marginBottom: 18,
    letterSpacing: 1,
  },
  gameCard: {
    backgroundColor: "#211735",
    borderRadius: 20,
    padding: 18,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: "#49366C",
  },
  completedGameCard: {
    borderColor: "#22C55E",
  },
  incorrectGameCard: {
    borderColor: "#EF4444",
  },
  gameHeader: {
    flexDirection: "row",
    alignItems: "center",
  },
  gameIcon: {
    width: 48,
    height: 48,
    backgroundColor: "#302052",
    borderRadius: 14,
    justifyContent: "center",
    alignItems: "center",
  },
  iconText: {
    fontSize: 25,
  },
  gameInfo: {
    marginLeft: 12,
    flex: 1,
  },
  gameNumber: {
    color: "#A99DBD",
    fontSize: 10,
    fontWeight: "700",
  },
  category: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "900",
    marginTop: 4,
  },
  timerBadge: {
    backgroundColor: "#49366C",
    borderRadius: 10,
    paddingHorizontal: 10,
    paddingVertical: 7,
  },
  timerText: {
    color: "#E9D5FF",
    fontSize: 11,
    fontWeight: "800",
  },
  question: {
    color: "#FFFFFF",
    fontSize: 17,
    fontWeight: "700",
    lineHeight: 25,
    marginTop: 22,
    marginBottom: 18,
  },
  optionsContainer: {
    gap: 10,
  },
  option: {
    backgroundColor: "#302342",
    borderRadius: 12,
    padding: 13,
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#49366C",
  },
  optionLabel: {
    color: "#A78BFA",
    fontWeight: "900",
    fontSize: 13,
    width: 28,
  },
  optionText: {
    color: "#FFFFFF",
    fontSize: 13,
    flex: 1,
  },
  playButton: {
    backgroundColor: "#8B5CF6",
    borderRadius: 12,
    padding: 16,
    marginTop: 18,
  },
  playButtonText: {
    color: "#FFFFFF",
    fontWeight: "900",
    textAlign: "center",
    letterSpacing: 1,
  },
  completedButton: {
    backgroundColor: "#14532D",
    borderRadius: 12,
    padding: 16,
    marginTop: 18,
  },
  completedButtonText: {
    color: "#86EFAC",
    fontWeight: "900",
    textAlign: "center",
    letterSpacing: 0.5,
  },
  incorrectButton: {
    backgroundColor: "#7F1D1D",
    borderRadius: 12,
    padding: 16,
    marginTop: 18,
  },
  incorrectButtonText: {
    color: "#FCA5A5",
    fontWeight: "900",
    textAlign: "center",
    letterSpacing: 0.5,
  },
  expiredButton: {
    backgroundColor: "#49366C",
    borderRadius: 12,
    padding: 16,
    marginTop: 18,
  },
  expiredButtonText: {
    color: "#FCD34D",
    fontWeight: "900",
    textAlign: "center",
  },
  dayCompleteCard: {
    backgroundColor: "#14532D",
    borderRadius: 18,
    padding: 22,
    marginTop: 10,
    borderWidth: 1,
    borderColor: "#22C55E",
  },
  dayCompleteTitle: {
    color: "#86EFAC",
    fontSize: 19,
    fontWeight: "900",
    textAlign: "center",
  },
  dayCompleteDescription: {
    color: "#DCFCE7",
    fontSize: 13,
    lineHeight: 21,
    textAlign: "center",
    marginTop: 10,
  },
});
