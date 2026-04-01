import React from "react";
import {
  ScrollView,
  View,
  Text,
  StyleSheet,
  Platform,
} from "react-native";
import Animated, { FadeInDown } from "react-native-reanimated";
import { LinearGradient } from "expo-linear-gradient";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useColors } from "@/hooks/useColors";
import { VipCard } from "@/components/VipCard";
import { Feather } from "@expo/vector-icons";

const PERKS = [
  { icon: "⚡", label: "Instant Access" },
  { icon: "🔒", label: "100% Safe" },
  { icon: "🎯", label: "All-in-One" },
];

export default function VipScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const topPad = Platform.OS === "web" ? 67 : insets.top;

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: colors.background }]}
      contentContainerStyle={[
        styles.content,
        {
          paddingTop: topPad + 16,
          paddingBottom: (Platform.OS === "web" ? 34 : insets.bottom) + 100,
        },
      ]}
      showsVerticalScrollIndicator={false}
    >
      {/* Header */}
      <Animated.View entering={FadeInDown.delay(50).springify()} style={styles.pageHeader}>
        <LinearGradient
          colors={["rgba(245,158,11,0.12)", "transparent"]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={styles.headerAccent}
        />
        <View style={styles.headerTitleRow}>
          <Text style={styles.crown}>👑</Text>
          <Text style={[styles.pageTitle, { color: colors.foreground }]}>VIP Membership</Text>
        </View>
        <Text style={[styles.pageSubtitle, { color: colors.mutedForeground }]}>
          All-in-one premium access at the best price
        </Text>
      </Animated.View>

      {/* Perk pills */}
      <Animated.View entering={FadeInDown.delay(120)} style={styles.perksRow}>
        {PERKS.map((p) => (
          <View key={p.label} style={[styles.perkPill, { backgroundColor: "rgba(245,158,11,0.08)", borderColor: "rgba(245,158,11,0.22)" }]}>
            <Text style={styles.perkIcon}>{p.icon}</Text>
            <Text style={[styles.perkLabel, { color: colors.gold }]}>{p.label}</Text>
          </View>
        ))}
      </Animated.View>

      {/* VIP Card */}
      <VipCard />

      {/* Trust note */}
      <Animated.View entering={FadeInDown.delay(750)} style={[styles.trustNote, { backgroundColor: "rgba(6,182,212,0.06)", borderColor: "rgba(6,182,212,0.18)" }]}>
        <Feather name="shield" size={14} color={colors.accent} />
        <Text style={[styles.trustText, { color: colors.mutedForeground }]}>
          Trusted by 150,000+ members · DM @fly_vx to purchase
        </Text>
      </Animated.View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { paddingHorizontal: 18 },
  pageHeader: {
    marginBottom: 16,
    paddingLeft: 16,
    position: "relative",
  },
  headerAccent: {
    position: "absolute",
    left: 0,
    top: 0,
    bottom: 0,
    width: 4,
    borderRadius: 4,
  },
  headerTitleRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  crown: { fontSize: 24 },
  pageTitle: {
    fontSize: 26,
    fontFamily: "Inter_700Bold",
    letterSpacing: -0.5,
  },
  pageSubtitle: {
    fontSize: 13,
    fontFamily: "Inter_400Regular",
    marginTop: 4,
  },
  perksRow: {
    flexDirection: "row",
    gap: 8,
    marginBottom: 16,
    flexWrap: "wrap",
  },
  perkPill: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    borderWidth: 1,
  },
  perkIcon: { fontSize: 13 },
  perkLabel: { fontSize: 12, fontFamily: "Inter_600SemiBold" },
  trustNote: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    padding: 14,
    borderRadius: 12,
    borderWidth: 1,
    marginTop: 4,
  },
  trustText: { fontSize: 12, fontFamily: "Inter_400Regular", flex: 1, lineHeight: 18 },
});
