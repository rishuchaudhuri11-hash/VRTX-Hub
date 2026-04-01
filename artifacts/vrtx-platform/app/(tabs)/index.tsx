import React, { useEffect } from "react";
import {
  ScrollView,
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Linking,
  Platform,
  Image,
  Dimensions,
} from "react-native";
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  withSpring,
  withDelay,
  withRepeat,
  withSequence,
  Easing,
  FadeInDown,
  FadeIn,
  ZoomIn,
} from "react-native-reanimated";
import { LinearGradient } from "expo-linear-gradient";
import { Feather } from "@expo/vector-icons";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useColors } from "@/hooks/useColors";

const { width: SCREEN_WIDTH } = Dimensions.get("window");

const STATS = [
  { value: "587+", label: "Courses" },
  { value: "3K+", label: "Reels" },
  { value: "150K+", label: "Members" },
  { value: "1", label: "AI Agent" },
];

const FEATURES = [
  {
    icon: "🎓",
    title: "Paid Courses",
    desc: "587+ premium courses from top creators",
    color: "#a855f7",
    bg: "rgba(168,85,247,0.10)",
  },
  {
    icon: "🤖",
    title: "AI Tools",
    desc: "Best AI productivity tools to 10x your output",
    color: "#06b6d4",
    bg: "rgba(6,182,212,0.10)",
  },
  {
    icon: "🎬",
    title: "Movies & Series",
    desc: "Latest OTT content, reels & entertainment",
    color: "#ef4444",
    bg: "rgba(239,68,68,0.10)",
  },
  {
    icon: "💡",
    title: "Pro Methods",
    desc: "Expert tips, strategies & growth hacks",
    color: "#f59e0b",
    bg: "rgba(245,158,11,0.10)",
  },
  {
    icon: "📱",
    title: "Pro Apps",
    desc: "Exclusive premium & modded applications",
    color: "#10b981",
    bg: "rgba(16,185,129,0.10)",
  },
  {
    icon: "📚",
    title: "Study Material",
    desc: "Class 9–12 academic content & notes",
    color: "#8b5cf6",
    bg: "rgba(139,92,246,0.10)",
  },
];

function LogoGlow() {
  const scale = useSharedValue(1);
  const opacity = useSharedValue(0.6);

  useEffect(() => {
    scale.value = withRepeat(
      withSequence(
        withTiming(1.18, { duration: 2000, easing: Easing.inOut(Easing.sin) }),
        withTiming(1, { duration: 2000, easing: Easing.inOut(Easing.sin) })
      ),
      -1,
      false
    );
    opacity.value = withRepeat(
      withSequence(
        withTiming(1, { duration: 2000, easing: Easing.inOut(Easing.sin) }),
        withTiming(0.5, { duration: 2000, easing: Easing.inOut(Easing.sin) })
      ),
      -1,
      false
    );
  }, []);

  const glowStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
    opacity: opacity.value,
  }));

  return (
    <Animated.View style={[StyleSheet.absoluteFill, glowStyle]}>
      <View style={styles.glowRing} />
    </Animated.View>
  );
}

function StatCard({ value, label, delay }: { value: string; label: string; delay: number }) {
  const colors = useColors();
  return (
    <Animated.View entering={FadeInDown.delay(delay).springify()} style={styles.statCard}>
      <LinearGradient
        colors={["rgba(168,85,247,0.12)", "rgba(6,182,212,0.06)"]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={[styles.statCardInner, { borderColor: "rgba(168,85,247,0.18)" }]}
      >
        <Text style={[styles.statValue, { color: "#fff" }]}>{value}</Text>
        <Text style={[styles.statLabel, { color: colors.mutedForeground }]}>{label}</Text>
      </LinearGradient>
    </Animated.View>
  );
}

function FeatureCard({ item, index }: { item: typeof FEATURES[0]; index: number }) {
  const colors = useColors();
  const scale = useSharedValue(1);

  const animStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  return (
    <Animated.View entering={FadeInDown.delay(300 + index * 80).springify()}>
      <Animated.View style={[styles.featureCardWrap, animStyle]}>
      <TouchableOpacity
        activeOpacity={0.85}
        onPressIn={() => { scale.value = withSpring(0.96); }}
        onPressOut={() => { scale.value = withSpring(1); }}
        style={styles.featureCardTouch}
      >
        <LinearGradient
          colors={[item.bg as any, "rgba(13,13,26,0.9)"]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={[styles.featureCard, { borderColor: `${item.color}28` }]}
        >
          <View style={[styles.featureIconWrap, { backgroundColor: `${item.color}18` }]}>
            <Text style={styles.featureIcon}>{item.icon}</Text>
          </View>
          <View style={{ flex: 1 }}>
            <Text style={[styles.featureTitle, { color: colors.foreground }]}>{item.title}</Text>
            <Text style={[styles.featureDesc, { color: colors.mutedForeground }]}>{item.desc}</Text>
          </View>
          <Feather name="chevron-right" size={16} color={item.color} />
        </LinearGradient>
      </TouchableOpacity>
      </Animated.View>
    </Animated.View>
  );
}

function PulsingBadge() {
  const colors = useColors();
  const opacity = useSharedValue(1);
  useEffect(() => {
    opacity.value = withRepeat(
      withSequence(
        withTiming(0.5, { duration: 900 }),
        withTiming(1, { duration: 900 })
      ),
      -1
    );
  }, []);
  const dotStyle = useAnimatedStyle(() => ({ opacity: opacity.value }));

  return (
    <Animated.View entering={FadeIn.delay(200)} style={styles.badge}>
      <Animated.View style={[styles.badgeDot, dotStyle]} />
      <Text style={[styles.badgeText, { color: colors.mutedForeground }]}>
        Your AI-Powered Learning Hub
      </Text>
    </Animated.View>
  );
}

export default function HomeScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const topPad = Platform.OS === "web" ? 67 : insets.top;
  const bottomPad = (Platform.OS === "web" ? 34 : insets.bottom) + 100;

  const titleOpacity = useSharedValue(0);
  const titleY = useSharedValue(30);

  useEffect(() => {
    titleOpacity.value = withDelay(100, withTiming(1, { duration: 700 }));
    titleY.value = withDelay(100, withSpring(0, { damping: 14 }));
  }, []);

  const titleStyle = useAnimatedStyle(() => ({
    opacity: titleOpacity.value,
    transform: [{ translateY: titleY.value }],
  }));

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: colors.background }]}
      contentContainerStyle={[styles.content, { paddingTop: topPad + 8, paddingBottom: bottomPad }]}
      showsVerticalScrollIndicator={false}
    >
      {/* ── HERO ── */}
      <View style={styles.hero}>
        {/* Background mesh glow */}
        <View style={styles.meshGlow1} />
        <View style={styles.meshGlow2} />

        {/* Logo */}
        <Animated.View entering={ZoomIn.delay(50).springify()} style={styles.logoWrap}>
          <LogoGlow />
          <LinearGradient
            colors={["#1e0a3c", "#0a0a1a"]}
            style={styles.logoRing}
          >
            <Image
              source={require("@/assets/images/icon.png")}
              style={styles.logo}
              resizeMode="contain"
            />
          </LinearGradient>
        </Animated.View>

        {/* Badge */}
        <PulsingBadge />

        {/* Title */}
        <Animated.View style={titleStyle}>
          <Text style={styles.heroTitle}>VRTX</Text>
        </Animated.View>

        {/* Subtitle */}
        <Animated.View entering={FadeInDown.delay(250).springify()}>
          <Text style={[styles.heroSub, { color: colors.mutedForeground }]}>
            Courses · AI Tools · Entertainment · More
          </Text>
        </Animated.View>

        {/* CTA Buttons */}
        <Animated.View entering={FadeInDown.delay(350).springify()} style={styles.ctaRow}>
          <TouchableOpacity
            onPress={() => Linking.openURL("https://t.me/VRTXxR")}
            activeOpacity={0.85}
            style={{ flex: 1 }}
          >
            <LinearGradient
              colors={["#a855f7", "#7c3aed"]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={styles.primaryBtn}
            >
              <Feather name="send" size={16} color="#fff" />
              <Text style={styles.primaryBtnText}>Join Channel</Text>
            </LinearGradient>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => Linking.openURL("https://t.me/fly_vx")}
            activeOpacity={0.85}
            style={[styles.secondaryBtn, { borderColor: "rgba(6,182,212,0.4)", backgroundColor: "rgba(6,182,212,0.08)" }]}
          >
            <Feather name="message-circle" size={16} color={colors.accent} />
            <Text style={[styles.secondaryBtnText, { color: colors.accent }]}>DM Us</Text>
          </TouchableOpacity>
        </Animated.View>
      </View>

      {/* ── STATS ── */}
      <Animated.View entering={FadeInDown.delay(200)} style={styles.statsRow}>
        {STATS.map((s, i) => (
          <StatCard key={s.label} value={s.value} label={s.label} delay={220 + i * 60} />
        ))}
      </Animated.View>

      {/* ── SECTION LABEL ── */}
      <Animated.View entering={FadeInDown.delay(290)} style={styles.sectionLabel}>
        <View style={[styles.sectionLine, { backgroundColor: colors.primary }]} />
        <Text style={[styles.sectionTitle, { color: colors.foreground }]}>What We Offer</Text>
        <View style={[styles.sectionLine, { backgroundColor: "rgba(168,85,247,0.2)" }]} />
      </Animated.View>

      {/* ── FEATURE CARDS ── */}
      <View style={styles.featuresGrid}>
        {FEATURES.map((item, i) => (
          <FeatureCard key={item.title} item={item} index={i} />
        ))}
      </View>

      {/* ── VIP BANNER ── */}
      <Animated.View entering={FadeInDown.delay(600).springify()} style={styles.vipBannerWrap}>
        <TouchableOpacity onPress={() => Linking.openURL("https://t.me/fly_vx")} activeOpacity={0.88}>
          <LinearGradient
            colors={["#78350f", "#1c0a00", "#0a0a0f"]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={[styles.vipBanner, { borderColor: "rgba(245,158,11,0.3)" }]}
          >
            <View style={styles.vipLeft}>
              <View style={[styles.vipBadge, { backgroundColor: "rgba(245,158,11,0.15)", borderColor: "rgba(245,158,11,0.35)" }]}>
                <Text style={styles.vipBadgeText}>⚡ VIP</Text>
              </View>
              <Text style={styles.vipTitle}>Go VIP for ₹999</Text>
              <Text style={[styles.vipDesc, { color: "rgba(255,255,255,0.55)" }]}>
                3000+ courses · 150K reels · Lifetime
              </Text>
            </View>
            <View style={[styles.vipArrow, { backgroundColor: "rgba(245,158,11,0.18)" }]}>
              <Feather name="arrow-right" size={18} color="#f59e0b" />
            </View>
          </LinearGradient>
        </TouchableOpacity>
      </Animated.View>

      {/* ── FOOTER ── */}
      <Animated.View entering={FadeInDown.delay(700)} style={[styles.footer, { borderColor: colors.border }]}>
        <Feather name="at-sign" size={13} color={colors.mutedForeground} />
        <Text style={[styles.footerText, { color: colors.mutedForeground }]}>
          DM for queries or purchases: @fly_vx
        </Text>
      </Animated.View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { paddingHorizontal: 18 },

  /* HERO */
  hero: {
    alignItems: "center",
    paddingTop: 24,
    paddingBottom: 32,
    marginBottom: 4,
    position: "relative",
    overflow: "hidden",
  },
  meshGlow1: {
    position: "absolute",
    top: -40,
    left: SCREEN_WIDTH * 0.1,
    width: 280,
    height: 280,
    borderRadius: 140,
    backgroundColor: "rgba(168,85,247,0.07)",
  },
  meshGlow2: {
    position: "absolute",
    top: 60,
    right: -60,
    width: 200,
    height: 200,
    borderRadius: 100,
    backgroundColor: "rgba(6,182,212,0.05)",
  },
  logoWrap: {
    width: 96,
    height: 96,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 14,
  },
  glowRing: {
    width: 96,
    height: 96,
    borderRadius: 48,
    backgroundColor: "rgba(168,85,247,0.25)",
  },
  logoRing: {
    position: "absolute",
    width: 80,
    height: 80,
    borderRadius: 22,
    alignItems: "center",
    justifyContent: "center",
    overflow: "hidden",
  },
  logo: { width: 72, height: 72 },
  badge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    marginBottom: 10,
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 20,
    backgroundColor: "rgba(168,85,247,0.08)",
    borderWidth: 1,
    borderColor: "rgba(168,85,247,0.20)",
  },
  badgeDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: "#a855f7",
  },
  badgeText: { fontSize: 12, fontFamily: "Inter_500Medium", letterSpacing: 0.3 },
  heroTitle: {
    fontSize: 68,
    fontFamily: "Inter_700Bold",
    color: "#ffffff",
    letterSpacing: -3,
    textAlign: "center",
  },
  heroSub: {
    fontSize: 13,
    fontFamily: "Inter_400Regular",
    textAlign: "center",
    letterSpacing: 0.4,
    marginTop: 6,
    marginBottom: 22,
  },
  ctaRow: {
    flexDirection: "row",
    gap: 10,
    width: "100%",
    marginTop: 4,
  },
  primaryBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    paddingVertical: 15,
    borderRadius: 14,
  },
  primaryBtnText: { fontSize: 15, fontFamily: "Inter_700Bold", color: "#fff" },
  secondaryBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 7,
    paddingVertical: 15,
    paddingHorizontal: 20,
    borderRadius: 14,
    borderWidth: 1.5,
  },
  secondaryBtnText: { fontSize: 15, fontFamily: "Inter_600SemiBold" },

  /* STATS */
  statsRow: {
    flexDirection: "row",
    gap: 10,
    marginBottom: 28,
  },
  statCard: { flex: 1 },
  statCardInner: {
    alignItems: "center",
    paddingVertical: 14,
    borderRadius: 14,
    borderWidth: 1,
  },
  statValue: { fontSize: 18, fontFamily: "Inter_700Bold" },
  statLabel: { fontSize: 11, fontFamily: "Inter_400Regular", marginTop: 2 },

  /* SECTION */
  sectionLabel: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    marginBottom: 16,
  },
  sectionLine: { flex: 1, height: 1 },
  sectionTitle: { fontSize: 13, fontFamily: "Inter_600SemiBold", letterSpacing: 1.2, textTransform: "uppercase" },

  /* FEATURES */
  featuresGrid: { gap: 10, marginBottom: 22 },
  featureCardWrap: { width: "100%" },
  featureCardTouch: { borderRadius: 16 },
  featureCard: {
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
    padding: 16,
    borderRadius: 16,
    borderWidth: 1,
  },
  featureIconWrap: {
    width: 46,
    height: 46,
    borderRadius: 13,
    alignItems: "center",
    justifyContent: "center",
  },
  featureIcon: { fontSize: 22 },
  featureTitle: { fontSize: 15, fontFamily: "Inter_600SemiBold", marginBottom: 2 },
  featureDesc: { fontSize: 12, fontFamily: "Inter_400Regular", lineHeight: 17 },

  /* VIP */
  vipBannerWrap: { marginBottom: 18 },
  vipBanner: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: 20,
    borderRadius: 18,
    borderWidth: 1,
  },
  vipLeft: { gap: 4 },
  vipBadge: {
    alignSelf: "flex-start",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
    borderWidth: 1,
    marginBottom: 4,
  },
  vipBadgeText: { fontSize: 12, fontFamily: "Inter_700Bold", color: "#f59e0b" },
  vipTitle: { fontSize: 20, fontFamily: "Inter_700Bold", color: "#fff" },
  vipDesc: { fontSize: 13, fontFamily: "Inter_400Regular" },
  vipArrow: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
  },

  /* FOOTER */
  footer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    paddingVertical: 14,
    borderTopWidth: 1,
    marginTop: 4,
  },
  footerText: { fontSize: 13, fontFamily: "Inter_400Regular" },
});
