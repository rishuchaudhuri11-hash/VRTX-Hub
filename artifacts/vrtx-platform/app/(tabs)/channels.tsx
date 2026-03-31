import React from "react";
import {
  ScrollView,
  View,
  StyleSheet,
  Platform,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useColors } from "@/hooks/useColors";
import { SectionHeader } from "@/components/SectionHeader";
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
      contentContainerStyle={[styles.content, {
        paddingTop: topPad + 16,
        paddingBottom: (Platform.OS === "web" ? 34 : insets.bottom) + 100,
      }]}
      showsVerticalScrollIndicator={false}
    >
      <SectionHeader
        title="All Channels"
        subtitle="Tap any channel to join on Telegram"
        accent={colors.primary}
      />

      <View style={styles.list}>
        {CHANNELS.map((ch) => (
          <ChannelRow
            key={ch.url}
            name={ch.name}
            description={ch.description}
            url={ch.url}
            icon={ch.icon}
            accent={ch.accent}
          />
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    paddingHorizontal: 18,
  },
  list: {
    gap: 2,
  },
});
