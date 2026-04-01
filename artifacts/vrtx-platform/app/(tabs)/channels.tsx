import React from "react";
import {
  ScrollView,
  View,
  Text,
  StyleSheet,
  Platform,
} from "react-native";
import Animated, { FadeInDown, FadeIn } from "react-native-reanimated";
import { LinearGradient } from "expo-linear-gradient";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useColors } from "@/hooks/useColors";
import { ChannelRow } from "@/components/ChannelRow";

const CHANNELS = [
  {
    name: "VRTX Main Channel",
    description: "Main hub — all updates & announcements",
    url: "https://t.me/VRTXxR",
    icon: "⚡",
    accent: "#a855f7",
  },
  {
    name: "Courses & Packs",
    description: "Premium courses and learning packs",
    url: "https://t.me/lawtycoursesVRTXx",
    icon: "🎓",
    accent: "#06b6d4",
  },
  {
    name: "Movies & Web-Series",
    description: "Latest films, web series & OTT content",
    url: "https://t.me/lawtymoviesVRTXx",
    icon: "🎬",
    accent: "#ef4444",
  },
  {
    name: "Academic Studies",
    description: "Class 9-12 study material & resources",
    url: "https://t.me/lawtystudiesVRTXx",
    icon: "📚",
    accent: "#10b981",
  },
  {
    name: "Meme Page",
    description: "Fun reels & entertainment content",
    url: "https://t.me/reelflix_album",
    icon: "😂",
    accent: "#f59e0b",
  },
  {
    name: "Backup Channel",
    description: "Backup — never miss any content",
    url: "https://t.me/xeroxbackup",
    icon: "💾",
    accent: "#6366f1",
  },
  {
    name: "Tech Channel (Personal)",
    description: "Personal tech updates & discoveries",
    url: "https://t.me/valuedropX",
    icon: "🔬",
    accent: "#06b6d4",
  },
];

export default function ChannelsScreen() {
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
          colors={["rgba(168,85,247,0.12)", "transparent"]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={styles.headerAccent}
        />
        <Text style={[styles.pageTitle, { color: colors.foreground }]}>All Channels</Text>
        <Text style={[styles.pageSubtitle, { color: colors.mutedForeground }]}>
          Tap any channel to join on Telegram
        </Text>
      </Animated.View>

      {/* Count badge */}
      <Animated.View entering={FadeIn.delay(120)} style={styles.countBadge}>
        <View style={[styles.countPill, { backgroundColor: "rgba(168,85,247,0.1)", borderColor: "rgba(168,85,247,0.25)" }]}>
          <Text style={[styles.countText, { color: colors.primary }]}>
            {CHANNELS.length} channels
          </Text>
        </View>
      </Animated.View>

      {/* Channel list */}
      <View style={styles.list}>
        {CHANNELS.map((ch, i) => (
          <Animated.View key={ch.url} entering={FadeInDown.delay(100 + i * 70).springify()}>
            <ChannelRow
              name={ch.name}
              description={ch.description}
              url={ch.url}
              icon={ch.icon}
              accent={ch.accent}
            />
          </Animated.View>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { paddingHorizontal: 18 },
  pageHeader: {
    marginBottom: 14,
    paddingLeft: 16,
    position: "relative",
    overflow: "hidden",
  },
  headerAccent: {
    position: "absolute",
    left: 0,
    top: 0,
    bottom: 0,
    width: 4,
    borderRadius: 4,
  },
  pageTitle: {
    fontSize: 28,
    fontFamily: "Inter_700Bold",
    letterSpacing: -0.5,
  },
  pageSubtitle: {
    fontSize: 13,
    fontFamily: "Inter_400Regular",
    marginTop: 4,
  },
  countBadge: {
    marginBottom: 16,
  },
  countPill: {
    alignSelf: "flex-start",
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 20,
    borderWidth: 1,
  },
  countText: {
    fontSize: 12,
    fontFamily: "Inter_600SemiBold",
  },
  list: {},
});
