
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
import { useState, useCallback, useEffect } from "react";
import { router, useFocusEffect } from "expo-router";
import * as SecureStore from "expo-secure-store";
import api from "../services/api";

type DayProgress = {
  dayNumber: number;
  totalGames: number;
  completedGames: number;
  remainingGames: number;
  progressPercentage: number;
  status: "completed" | "in_progress" | "not_started";
  availability?: "available" | "locked" | "expired";
};

export default function CalendarScreen() {
  const [days, setDays] = useState<DayProgress[]>([]);
  const [loading, setLoading] = useState(true);
  const [unlockedDay, setUnlockedDay] = useState(1);
  const [started, setStarted] = useState(false);
  const [remainingMilliseconds, setRemainingMilliseconds] =
    useState<number | null>(null);

  const fetchProgress = useCallback(async () => {
    try {
      const token = await SecureStore.getItemAsync("userToken");

      if (!token) {
        router.replace("/login");
        return;
      }

      const response = await api.get("/day-progress", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (response.data.success) {
        setDays(response.data.days || []);
        setUnlockedDay(response.data.unlockedDay || 1);
        setStarted(response.data.started || false);
        setRemainingMilliseconds(
          response.data.remainingMilliseconds ?? null
        );
      }
    } catch (error: any) {
      console.log(
        "Calendar error:",
        error.response?.data || error.message
      );

      Alert.alert("Error", "Unable to load your calendar.");
    } finally {
      setLoading(false);
    }
  }, []);

  // Fetch fresh progress whenever the calendar screen opens
  useFocusEffect(
    useCallback(() => {
      let isActive = true;

      const load = async () => {
        if (isActive) {
          setLoading(true);
          await fetchProgress();
        }
      };

      load();

      return () => {
        isActive = false;
      };
    }, [fetchProgress])
  );

  // Countdown display. The server remains the source of truth.
  useEffect(() => {
    if (
      !started ||
      remainingMilliseconds === null ||
      remainingMilliseconds <= 0
    ) {
      return;
    }

    const interval = setInterval(() => {
      setRemainingMilliseconds((previous) => {
        if (previous === null) return null;

        if (previous <= 1000) {
          clearInterval(interval);
          fetchProgress();
          return 0;
        }

        return previous - 1000;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [started, remainingMilliseconds === null, fetchProgress]);

  const formatCountdown = (milliseconds: number) => {
    const totalSeconds = Math.max(
      0,
      Math.floor(milliseconds / 1000)
    );

    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;

    return [
      String(hours).padStart(2, "0"),
      String(minutes).padStart(2, "0"),
      String(seconds).padStart(2, "0"),
    ].join(":");
  };

  const getDayProgress = (day: number) => {
    return days.find((item) => item.dayNumber === day);
  };

  const getAvailability = (day: number) => {
    if (day < unlockedDay) return "expired";
    if (day === unlockedDay) return "available";
    return "locked";
  };

  const handleDayPress = (day: number) => {
    const availability = getAvailability(day);

    if (availability === "locked") {
      Alert.alert(
        "Day Locked 🔒",
        `Day ${day} will unlock when your 24-hour schedule reaches that day.`
      );
      return;
    }

    if (availability === "expired") {
      Alert.alert(
        "Day Expired",
        "This challenge day has expired. You cannot replay previous days."
      );
      return;
    }

    router.push({
      pathname: "/challenge",
      params: {
        dayNumber: String(day),
      },
    });
  };

  const completedDays = days.filter(
    (item) => item.status === "completed"
  ).length;

  if (loading) {
    return (
      <LinearGradient
        colors={["#100B24", "#1C1238", "#090714"]}
        style={styles.center}
      >
        <ActivityIndicator size="large" color="#A78BFA" />
        <Text style={styles.loadingText}>
          Loading your calendar...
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
          <TouchableOpacity
            onPress={() => router.back()}
            style={styles.backButton}
          >
            <Text style={styles.backText}>← Back</Text>
          </TouchableOpacity>

          <Text style={styles.headerLabel}>
            YOUR JOURNEY
          </Text>

          <Text style={styles.title}>
            30-Day Challenge
          </Text>

          <Text style={styles.subtitle}>
            One day at a time. One step closer to a sharper mind.
          </Text>

          {/* Overall Progress */}
          <View style={styles.progressCard}>
            <Text style={styles.progressTitle}>
              YOUR PROGRESS
            </Text>

            <Text style={styles.progressNumber}>
              {completedDays}/30
            </Text>

            <Text style={styles.progressSubtitle}>
              DAYS COMPLETED
            </Text>

            <View style={styles.progressBackground}>
              <View
                style={[
                  styles.progressFill,
                  {
                    width: `${(completedDays / 30) * 100}%`,
                  },
                ]}
              />
            </View>
          </View>

          {/* Current Day and Countdown */}
          <View style={styles.timerCard}>
            <Text style={styles.timerLabel}>
              CURRENT CHALLENGE DAY
            </Text>

            <Text style={styles.currentDay}>
              DAY {unlockedDay}
            </Text>

            {!started ? (
              <Text style={styles.timerMessage}>
                Start your first Day 1 game to begin your 24-hour challenge clock.
              </Text>
            ) : unlockedDay === 30 ? (
              <Text style={styles.timerMessage}>
                Final challenge day! Make it count.
              </Text>
            ) : (
              <>
                <Text style={styles.timerMessage}>
                  NEXT DAY UNLOCKS IN
                </Text>

                <Text style={styles.countdown}>
                  {formatCountdown(remainingMilliseconds ?? 0)}
                </Text>
              </>
            )}
          </View>

          {/* Calendar */}
          <Text style={styles.sectionTitle}>
            CHALLENGE CALENDAR
          </Text>

          <View style={styles.calendarGrid}>
            {Array.from({ length: 30 }, (_, index) => {
              const day = index + 1;
              const progress = getDayProgress(day);
              const availability = getAvailability(day);

              const completed =
                progress?.status === "completed";

              return (
                <TouchableOpacity
                  key={day}
                  style={[
                    styles.dayCard,
                    availability === "available" &&
                      styles.unlockedDay,
                    availability === "locked" &&
                      styles.lockedDay,
                    availability === "expired" &&
                      styles.expiredDay,
                    completed &&
                      availability === "available" &&
                      styles.completedDay,
                  ]}
                  activeOpacity={0.8}
                  onPress={() => handleDayPress(day)}
                >
                  <Text style={styles.dayLabel}>
                    DAY
                  </Text>

                  <Text style={styles.dayNumber}>
                    {day}
                  </Text>

                  <Text style={styles.dayStatus}>
                    {availability === "expired"
                      ? "⌛"
                      : availability === "locked"
                      ? "🔒"
                      : completed
                      ? "✓"
                      : "▶"}
                  </Text>

                  {availability === "available" && progress && (
                    <Text style={styles.dayGames}>
                      {progress.completedGames}/5
                    </Text>
                  )}

                  {availability === "expired" && (
                    <Text style={styles.dayGames}>
                      Expired
                    </Text>
                  )}
                </TouchableOpacity>
              );
            })}
          </View>

          {/* Legend */}
          <View style={styles.legendCard}>
            <View style={styles.legendItem}>
              <View
                style={[
                  styles.legendDot,
                  { backgroundColor: "#22C55E" },
                ]}
              />
              <Text style={styles.legendText}>
                Completed
              </Text>
            </View>

            <View style={styles.legendItem}>
              <View
                style={[
                  styles.legendDot,
                  { backgroundColor: "#8B5CF6" },
                ]}
              />
              <Text style={styles.legendText}>
                Available
              </Text>
            </View>

            <View style={styles.legendItem}>
              <View
                style={[
                  styles.legendDot,
                  { backgroundColor: "#49366C" },
                ]}
              />
              <Text style={styles.legendText}>
                Locked
              </Text>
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
  center: {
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
  headerLabel: {
    color: "#A78BFA",
    fontSize: 11,
    letterSpacing: 3,
    fontWeight: "800",
  },
  title: {
    color: "#FFFFFF",
    fontSize: 30,
    fontWeight: "900",
    marginTop: 10,
  },
  subtitle: {
    color: "#A99DBD",
    fontSize: 13,
    lineHeight: 21,
    marginTop: 10,
  },
  progressCard: {
    backgroundColor: "#302052",
    borderRadius: 20,
    padding: 22,
    marginTop: 30,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: "#8B5CF6",
  },
  progressTitle: {
    color: "#C4B5FD",
    fontSize: 11,
    fontWeight: "800",
    letterSpacing: 2,
  },
  progressNumber: {
    color: "#FFFFFF",
    fontSize: 42,
    fontWeight: "900",
    marginTop: 12,
  },
  progressSubtitle: {
    color: "#A99DBD",
    fontSize: 10,
    letterSpacing: 2,
  },
  progressBackground: {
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
  timerCard: {
    backgroundColor: "#211735",
    borderRadius: 18,
    padding: 20,
    marginBottom: 35,
    borderWidth: 1,
    borderColor: "#6D4AA5",
    alignItems: "center",
  },
  timerLabel: {
    color: "#C4B5FD",
    fontSize: 10,
    fontWeight: "800",
    letterSpacing: 2,
  },
  currentDay: {
    color: "#FFFFFF",
    fontSize: 30,
    fontWeight: "900",
    marginTop: 8,
  },
  timerMessage: {
    color: "#A99DBD",
    fontSize: 12,
    textAlign: "center",
    marginTop: 12,
    lineHeight: 19,
  },
  countdown: {
    color: "#A78BFA",
    fontSize: 32,
    fontWeight: "900",
    marginTop: 8,
    fontVariant: ["tabular-nums"],
  },
  sectionTitle: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "900",
    letterSpacing: 1,
    marginBottom: 20,
  },
  calendarGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },
  dayCard: {
    width: "18%",
    aspectRatio: 0.85,
    borderRadius: 14,
    marginBottom: 12,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
  },
  completedDay: {
    backgroundColor: "#14532D",
    borderColor: "#22C55E",
  },
  unlockedDay: {
    backgroundColor: "#302052",
    borderColor: "#8B5CF6",
  },
  lockedDay: {
    backgroundColor: "#211735",
    borderColor: "#49366C",
    opacity: 0.7,
  },
  expiredDay: {
    backgroundColor: "#29202E",
    borderColor: "#6B536F",
    opacity: 0.8,
  },
  dayLabel: {
    color: "#C4B5FD",
    fontSize: 9,
    fontWeight: "800",
    letterSpacing: 1,
  },
  dayNumber: {
    color: "#FFFFFF",
    fontSize: 22,
    fontWeight: "900",
    marginTop: 3,
  },
  dayStatus: {
    fontSize: 13,
    marginTop: 3,
  },
  dayGames: {
    color: "#C4B5FD",
    fontSize: 9,
    marginTop: 2,
  },
  legendCard: {
    backgroundColor: "#211735",
    borderRadius: 15,
    padding: 16,
    marginTop: 20,
    flexDirection: "row",
    justifyContent: "space-between",
  },
  legendItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  legendDot: {
    width: 9,
    height: 9,
    borderRadius: 5,
  },
  legendText: {
    color: "#C4B5FD",
    fontSize: 10,
  },
});
