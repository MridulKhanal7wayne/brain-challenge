
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  ActivityIndicator,
  Alert,
} from "react-native";

import { LinearGradient } from "expo-linear-gradient";
import { useLocalSearchParams, router } from "expo-router";
import { useEffect, useState } from "react";
import * as SecureStore from "expo-secure-store";
import api from "../services/api";

type GameOption = {
  label: string;
  text: string;
};

type GameData = {
  id: string;
  category: string;
  question: string;
  options: GameOption[];
  timer: number;
};

type GameResult = {
  status: string;
  category?: string;
  selectedAnswer?: string;
  correctAnswer?: string;
  isCorrect?: boolean;
  timeTaken?: number;
  score: number;
};

export default function GameScreen() {
  const { gameId, dayNumber } = useLocalSearchParams<{
    gameId: string;
    dayNumber: string;
  }>();

  const currentDay = String(dayNumber || "1");

  const [game, setGame] = useState<GameData | null>(null);
  const [attemptId, setAttemptId] = useState("");
  const [selectedAnswer, setSelectedAnswer] = useState("");
  const [remainingTime, setRemainingTime] = useState(0);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<GameResult | null>(null);
  const [errorMessage, setErrorMessage] = useState("");

  // Start game on the backend
  useEffect(() => {
    let isMounted = true;

    const startGame = async () => {
      try {
        const token = await SecureStore.getItemAsync("userToken");

        if (!token) {
          router.replace("/login");
          return;
        }

        const response = await api.post(
          "/games/start",
          {
            dayNumber: Number(currentDay),
            gameId,
          },
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        if (!isMounted) return;

        setAttemptId(response.data.attemptId);
        setGame(response.data.game);
        setRemainingTime(response.data.game.timer);
      } catch (error: any) {
        const message =
          error.response?.data?.message ||
          "Unable to start this game.";

        if (isMounted) {
          setErrorMessage(message);
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    startGame();

    return () => {
      isMounted = false;
    };
  }, [gameId, currentDay]);

  // Countdown timer
  useEffect(() => {
    if (!game || result || remainingTime <= 0) {
      return;
    }

    const timer = setInterval(() => {
      setRemainingTime((previous) => Math.max(previous - 1, 0));
    }, 1000);

    return () => clearInterval(timer);
  }, [game, result, remainingTime]);

  // Submit answer
  const handleSubmit = async () => {
    if (!attemptId || submitting || result) return;

    if (!selectedAnswer && remainingTime > 0) {
      Alert.alert("Select an answer", "Please choose an option.");
      return;
    }

    try {
      setSubmitting(true);

      const token = await SecureStore.getItemAsync("userToken");

      if (!token) {
        router.replace("/login");
        return;
      }

      // If time has expired without a selection,
      // send a valid option so the backend can record expiry.
      const answerToSubmit = selectedAnswer || "A";

      const response = await api.post(
        "/games/submit",
        {
          attemptId,
          selectedAnswer: answerToSubmit,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setResult(response.data.result);
    } catch (error: any) {
      Alert.alert(
        "Submission Failed",
        error.response?.data?.message ||
          "Unable to submit your answer."
      );
    } finally {
      setSubmitting(false);
    }
  };

  const formatTime = (seconds: number) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;

    return `${String(minutes).padStart(2, "0")}:${String(
      remainingSeconds
    ).padStart(2, "0")}`;
  };

  // Return to the same day's challenge
  const goBackToChallenge = () => {
    router.replace({
      pathname: "/challenge",
      params: {
        dayNumber: currentDay,
      },
    });
  };

  if (loading) {
    return (
      <LinearGradient
        colors={["#100B24", "#1C1238", "#090714"]}
        style={styles.center}
      >
        <ActivityIndicator size="large" color="#A78BFA" />
        <Text style={styles.loadingText}>Starting your game...</Text>
      </LinearGradient>
    );
  }

  if (errorMessage || !game) {
    return (
      <LinearGradient
        colors={["#100B24", "#1C1238", "#090714"]}
        style={styles.center}
      >
        <Text style={styles.errorText}>
          {errorMessage || "Game not found."}
        </Text>

        <TouchableOpacity
          style={styles.button}
          onPress={() => router.back()}
        >
          <Text style={styles.buttonText}>GO BACK</Text>
        </TouchableOpacity>
      </LinearGradient>
    );
  }

  return (
    <LinearGradient
      colors={["#100B24", "#1C1238", "#090714"]}
      style={styles.container}
    >
      <ScrollView contentContainerStyle={styles.content}>
        <TouchableOpacity
          onPress={() => router.back()}
          style={styles.backButton}
        >
          <Text style={styles.backText}>← Back</Text>
        </TouchableOpacity>

        {!result ? (
          <>
            <Text style={styles.category}>
              {game.category.toUpperCase()} CHALLENGE
            </Text>

            <Text style={styles.title}>
              DAY {currentDay}
            </Text>

            <View style={styles.timerCard}>
              <Text style={styles.timerLabel}>TIME REMAINING</Text>

              <Text
                style={[
                  styles.timer,
                  remainingTime <= 10 && styles.timerWarning,
                ]}
              >
                {formatTime(remainingTime)}
              </Text>
            </View>

            <View style={styles.questionCard}>
              <Text style={styles.questionLabel}>YOUR QUESTION</Text>

              <Text style={styles.question}>
                {game.question}
              </Text>
            </View>

            <Text style={styles.chooseLabel}>
              SELECT YOUR ANSWER
            </Text>

            {game.options.map((option) => {
              const isSelected = selectedAnswer === option.label;

              return (
                <TouchableOpacity
                  key={option.label}
                  style={[
                    styles.option,
                    isSelected && styles.selectedOption,
                  ]}
                  disabled={remainingTime === 0 || submitting}
                  onPress={() => setSelectedAnswer(option.label)}
                >
                  <Text
                    style={[
                      styles.optionLabel,
                      isSelected && styles.selectedText,
                    ]}
                  >
                    {option.label}
                  </Text>

                  <Text
                    style={[
                      styles.optionText,
                      isSelected && styles.selectedText,
                    ]}
                  >
                    {option.text}
                  </Text>

                  {isSelected && (
                    <Text style={styles.checkmark}>✓</Text>
                  )}
                </TouchableOpacity>
              );
            })}

            <TouchableOpacity
              style={[
                styles.button,
                submitting && styles.disabledButton,
              ]}
              onPress={handleSubmit}
              disabled={submitting}
            >
              {submitting ? (
                <ActivityIndicator color="#FFFFFF" />
              ) : (
                <Text style={styles.buttonText}>
                  {remainingTime === 0
                    ? "TIME UP — SUBMIT"
                    : "SUBMIT ANSWER →"}
                </Text>
              )}
            </TouchableOpacity>
          </>
        ) : (
          <View style={styles.resultCard}>
            <Text style={styles.resultEmoji}>
              {result.isCorrect ? "🏆" : "💪"}
            </Text>

            <Text style={styles.resultTitle}>
              {result.status === "expired"
                ? "TIME EXPIRED"
                : result.isCorrect
                ? "CORRECT ANSWER!"
                : "NOT QUITE!"}
            </Text>

            <Text style={styles.resultScore}>
              +{result.score} POINTS
            </Text>

            {result.correctAnswer && (
              <Text style={styles.correctAnswer}>
                Correct answer: {result.correctAnswer}
              </Text>
            )}

            <Text style={styles.resultTime}>
              Time taken: {result.timeTaken ?? 0} seconds
            </Text>

            <TouchableOpacity
              style={styles.button}
              onPress={goBackToChallenge}
            >
              <Text style={styles.buttonText}>
                BACK TO CHALLENGE →
              </Text>
            </TouchableOpacity>
          </View>
        )}
      </ScrollView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 25,
  },
  content: {
    padding: 22,
    paddingTop: 60,
    paddingBottom: 50,
  },
  loadingText: {
    color: "#FFFFFF",
    marginTop: 15,
  },
  errorText: {
    color: "#FFFFFF",
    fontSize: 16,
    textAlign: "center",
    marginBottom: 20,
  },
  backButton: {
    marginBottom: 30,
  },
  backText: {
    color: "#A78BFA",
    fontSize: 15,
    fontWeight: "700",
  },
  category: {
    color: "#A78BFA",
    fontSize: 12,
    fontWeight: "900",
    letterSpacing: 3,
  },
  title: {
    color: "#FFFFFF",
    fontSize: 36,
    fontWeight: "900",
    marginTop: 8,
  },
  timerCard: {
    backgroundColor: "#302052",
    borderRadius: 20,
    padding: 22,
    alignItems: "center",
    marginTop: 30,
    borderWidth: 1,
    borderColor: "#8B5CF6",
  },
  timerLabel: {
    color: "#C4B5FD",
    fontSize: 11,
    fontWeight: "800",
    letterSpacing: 2,
  },
  timer: {
    color: "#FFFFFF",
    fontSize: 42,
    fontWeight: "900",
    marginTop: 8,
  },
  timerWarning: {
    color: "#F87171",
  },
  questionCard: {
    backgroundColor: "#211735",
    borderRadius: 20,
    padding: 22,
    marginTop: 30,
    borderWidth: 1,
    borderColor: "#49366C",
  },
  questionLabel: {
    color: "#A78BFA",
    fontSize: 10,
    fontWeight: "800",
    letterSpacing: 2,
  },
  question: {
    color: "#FFFFFF",
    fontSize: 21,
    fontWeight: "800",
    lineHeight: 31,
    marginTop: 15,
  },
  chooseLabel: {
    color: "#C4B5FD",
    fontSize: 12,
    fontWeight: "800",
    letterSpacing: 1,
    marginTop: 30,
    marginBottom: 15,
  },
  option: {
    backgroundColor: "#211735",
    borderRadius: 14,
    padding: 17,
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
    borderWidth: 1,
    borderColor: "#49366C",
  },
  selectedOption: {
    backgroundColor: "#49366C",
    borderColor: "#A78BFA",
  },
  optionLabel: {
    color: "#A78BFA",
    fontSize: 15,
    fontWeight: "900",
    width: 35,
  },
  optionText: {
    color: "#FFFFFF",
    fontSize: 15,
    flex: 1,
  },
  selectedText: {
    color: "#FFFFFF",
  },
  checkmark: {
    color: "#C4B5FD",
    fontSize: 18,
    fontWeight: "900",
  },
  button: {
    backgroundColor: "#8B5CF6",
    padding: 19,
    borderRadius: 15,
    marginTop: 25,
    width: "100%",
  },
  disabledButton: {
    opacity: 0.6,
  },
  buttonText: {
    color: "#FFFFFF",
    textAlign: "center",
    fontWeight: "900",
    letterSpacing: 1,
  },
  resultCard: {
    backgroundColor: "#211735",
    borderRadius: 22,
    padding: 25,
    alignItems: "center",
    marginTop: 70,
    borderWidth: 1,
    borderColor: "#8B5CF6",
  },
  resultEmoji: {
    fontSize: 60,
  },
  resultTitle: {
    color: "#FFFFFF",
    fontSize: 23,
    fontWeight: "900",
    marginTop: 20,
    textAlign: "center",
  },
  resultScore: {
    color: "#A78BFA",
    fontSize: 35,
    fontWeight: "900",
    marginTop: 20,
  },
  correctAnswer: {
    color: "#C4B5FD",
    fontSize: 14,
    marginTop: 15,
  },
  resultTime: {
    color: "#A99DBD",
    fontSize: 13,
    marginTop: 12,
  },
});
