import React from "react";
import {
  ScrollView,
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Linking,
  Platform,
  Image,
} from "react-native";
import { Feather } from "@expo/vector-icons";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useColors } from "@/hooks/useColors";
import { GradientCard } from "@/components/GradientCard";
import { SectionHeader } from "@/components/SectionHeader";
import { ContactButton } from "@/components/ContactButton";

const OFFERINGS = [
  { icon: "🎓", title: "Paid Courses", subtitle: "Premium learning from top creators", accent: "#a855f7" },
  { icon: "📱", title: "Pro Apps", subtitle: "Exclusive premium applications", accent: "#06b6d4" },
  { icon: "🎬", title: "Latest Movies & Web-Series", subtitle: "Fresh OTT content & more", accent: "#ef4444" },
  { icon: "💡", title: "Pro Tips & Methods", subtitle: "Expert strategies & hacks", accent: "#f59e0b" },
  { icon: "🤖", title: "AI Productivity Tools", subtitle: "Best tools to 10x your workflow", accent: "#10b981" },
  { icon: "📚", title: "Study Material (9-12)", subtitle: "Class 9 to 12 academic content", accent: "#8b5cf6" },
];

export default function HomeScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();

  const topPad = Platform.OS === "web" ? 67 : insets.top;

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: colors.background }]}
      contentContainerStyle={[styles.content, { paddingTop: topPad + 16, paddingBottom: (Platform.OS === "web" ? 34 : insets.bottom) + 100 }]}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.heroSection}>
        <View style={styles.heroTextCol}>
          <Text style={[styles.heroGreet, { color: colors.mutedForeground }]}>Welcome to</Text>
          <Text style={[styles.heroTitle, { color: colors.primary }]}>VRTX</Text>
          <Text style={[styles.heroSub, { color: colors.mutedForeground }]}>
            Your premium hub for courses, entertainment & tools
          </Text>
        </View>

        <TouchableOpacity
          style={[styles.mainChannelBtn, { backgroundColor: colors.primary }]}
          onPress={() => Linking.openURL("https://t.me/VRTXxR")}
          activeOpacity={0.8}
        >
          <Feather name="send" size={18} color="#fff" />
          <Text style={styles.mainChannelBtnText}>Join Main Channel</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.techChannelBtn, { borderColor: colors.accent, backgroundColor: `${colors.accent}15` }]}
          onPress={() => Linking.openURL("https://t.me/valuedropX")}
          activeOpacity={0.8}
        >
          <Feather name="cpu" size={15} color={colors.accent} />
          <Text style={[styles.techChannelBtnText, { color: colors.accent }]}>Tech Channel — valuedropX</Text>
        </TouchableOpacity>
      </View>

      <SectionHeader
        title="What We Offer"
        subtitle="Everything you need in one place"
        accent={colors.primary}
      />

      {OFFERINGS.map((item) => (
        <GradientCard
          key={item.title}
          title={item.title}
          subtitle={item.subtitle}
          icon={item.icon}
          accent={item.accent}
        />
      ))}

      <SectionHeader
        title="Get in Touch"
        subtitle="Reach out directly for any query"
        accent={colors.accent}
      />

      <View style={styles.contactRow}>
        <ContactButton
          label="DM on Telegram"
          url="https://t.me/fly_vx"
          accent={colors.primary}
          icon="send"
          variant="solid"
        />
        <ContactButton
          label="Main Channel"
          url="https://t.me/VRTXxR"
          accent={colors.accent}
          icon="radio"
          variant="outline"
        />
      </View>

      <View style={[styles.footerNote, { backgroundColor: colors.card, borderColor: colors.border }]}>
        <Feather name="at-sign" size={14} color={colors.mutedForeground} />
        <Text style={[styles.footerText, { color: colors.mutedForeground }]}>
          DM to buy or for any queries: @fly_vx
        </Text>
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
  heroSection: {
    marginBottom: 28,
    gap: 12,
  },
  heroTextCol: {
    marginBottom: 6,
  },
  heroGreet: {
    fontSize: 14,
    fontFamily: "Inter_400Regular",
    letterSpacing: 1,
    textTransform: "uppercase",
  },
  heroTitle: {
    fontSize: 48,
    fontFamily: "Inter_700Bold",
    letterSpacing: -1,
    lineHeight: 54,
  },
  heroSub: {
    fontSize: 14,
    fontFamily: "Inter_400Regular",
    lineHeight: 20,
    marginTop: 4,
  },
  mainChannelBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    paddingVertical: 14,
    borderRadius: 14,
  },
  mainChannelBtnText: {
    fontSize: 16,
    fontFamily: "Inter_700Bold",
    color: "#fff",
  },
  techChannelBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    paddingVertical: 12,
    borderRadius: 14,
    borderWidth: 1.5,
  },
  techChannelBtnText: {
    fontSize: 14,
    fontFamily: "Inter_600SemiBold",
  },
  contactRow: {
    flexDirection: "row",
    gap: 10,
    marginBottom: 12,
  },
  footerNote: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    padding: 14,
    borderRadius: 12,
    borderWidth: 1,
  },
  footerText: {
    fontSize: 13,
    fontFamily: "Inter_400Regular",
  },
});
