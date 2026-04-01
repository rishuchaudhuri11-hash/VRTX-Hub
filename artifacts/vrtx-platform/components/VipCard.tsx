import React, { useEffect } from "react";
import { StyleSheet, View, Text, TouchableOpacity, Linking } from "react-native";
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withSequence,
  withTiming,
  withSpring,
  FadeInDown,
  ZoomIn,
  Easing,
} from "react-native-reanimated";
import { LinearGradient } from "expo-linear-gradient";
import { Feather } from "@expo/vector-icons";
import { useColors } from "@/hooks/useColors";

const VIP_BENEFITS = [
  { icon: "🎓", text: "3000+ Courses included" },
  { icon: "🎬", text: "1,50,000+ Reels access" },
  { icon: "🛠️", text: "Premium packs & tools" },
  { icon: "🌍", text: "Indian + Foreign courses" },
  { icon: "♾️", text: "Lifetime access guaranteed" },
  { icon: "🔄", text: "Free future content updates" },
];

function ShimmerBorder() {
  const opacity = useSharedValue(0.4);
  useEffect(() => {
    opacity.value = withRepeat(
      withSequence(
        withTiming(1, { duration: 1400, easing: Easing.inOut(Easing.ease) }),
        withTiming(0.4, { duration: 1400, easing: Easing.inOut(Easing.ease) })
      ),
      -1
    );
  }, []);
  const shimStyle = useAnimatedStyle(() => ({ opacity: opacity.value }));
  return (
    <Animated.View style={[StyleSheet.absoluteFill, shimStyle, { borderRadius: 22, borderWidth: 1.5, borderColor: "#f59e0b" }]} pointerEvents="none" />
  );
}

export function VipCard() {
  const colors = useColors();
  const btnScale = useSharedValue(1);

  const btnStyle = useAnimatedStyle(() => ({
    transform: [{ scale: btnScale.value }],
  }));

  return (
    <Animated.View entering={FadeInDown.delay(100).springify()} style={styles.wrap}>
      <LinearGradient
        colors={["#1a0a00", "#0f0b00", "#0a0a0f"]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.card}
      >
        <ShimmerBorder />

        {/* Gold top bar */}
        <LinearGradient
          colors={["#f59e0b", "#d97706", "#92400e"]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={styles.topBar}
        />

        {/* Header */}
        <Animated.View entering={FadeInDown.delay(150)} style={styles.header}>
          <View>
            <View style={styles.titleRow}>
              <Text style={styles.crown}>👑</Text>
              <Text style={[styles.title, { color: colors.gold }]}>VIP Membership</Text>
            </View>
            <View style={styles.priceRow}>
              <Text style={[styles.priceAmount, { color: "#fff" }]}>₹999</Text>
              <View style={[styles.lifetimePill, { backgroundColor: "rgba(245,158,11,0.15)", borderColor: "rgba(245,158,11,0.3)" }]}>
                <Text style={[styles.lifetimeText, { color: colors.gold }]}>Lifetime</Text>
              </View>
            </View>
          </View>
          <Animated.View entering={ZoomIn.delay(200)} style={[styles.badge, { backgroundColor: colors.gold }]}>
            <Text style={styles.badgeText}>BEST{"\n"}VALUE</Text>
          </Animated.View>
        </Animated.View>

        {/* Divider */}
        <View style={[styles.divider, { backgroundColor: "rgba(245,158,11,0.15)" }]} />

        {/* Benefits */}
        <View style={styles.benefits}>
          {VIP_BENEFITS.map((b, i) => (
            <Animated.View key={i} entering={FadeInDown.delay(200 + i * 60)} style={styles.benefitRow}>
              <Text style={styles.benefitIcon}>{b.icon}</Text>
              <Text style={[styles.benefitText, { color: colors.foreground }]}>{b.text}</Text>
              <Feather name="check" size={14} color={colors.gold} />
            </Animated.View>
          ))}
        </View>

        {/* Discount box */}
        <Animated.View entering={FadeInDown.delay(560)}>
          <LinearGradient
            colors={["rgba(245,158,11,0.12)", "rgba(245,158,11,0.04)"]}
            style={[styles.discountBox, { borderColor: "rgba(245,158,11,0.30)" }]}
          >
            <View style={styles.discountHeader}>
              <Feather name="zap" size={15} color={colors.gold} />
              <Text style={[styles.discountTitle, { color: colors.gold }]}>Get 40% Discount!</Text>
            </View>
            <Text style={[styles.discountDesc, { color: colors.mutedForeground }]}>
              Bring 1 new buyer  OR  Get 20 new members on main channel
            </Text>
          </LinearGradient>
        </Animated.View>

        {/* Free note */}
        <Animated.View entering={FadeInDown.delay(620)} style={styles.freeNote}>
          <Feather name="gift" size={14} color={colors.accent} />
          <Text style={[styles.freeText, { color: colors.accent }]}>
            Free first lectures of all courses included
          </Text>
        </Animated.View>

        {/* Buttons */}
        <Animated.View entering={FadeInDown.delay(680)} style={styles.buttons}>
          <TouchableOpacity
            style={[styles.btn, styles.btnSecondary, { borderColor: "rgba(245,158,11,0.4)" }]}
            onPress={() => Linking.openURL("https://t.me/+AdHVP88xPS4wY2M1")}
            activeOpacity={0.75}
          >
            <Feather name="info" size={15} color={colors.gold} />
            <Text style={[styles.btnText, { color: colors.gold }]}>View Details</Text>
          </TouchableOpacity>
          <Animated.View style={[{ flex: 1 }, btnStyle]}>
            <TouchableOpacity
              style={styles.buyBtn}
              onPress={() => Linking.openURL("https://t.me/fly_vx")}
              onPressIn={() => { btnScale.value = withSpring(0.96); }}
              onPressOut={() => { btnScale.value = withSpring(1); }}
              activeOpacity={0.88}
            >
              <LinearGradient
                colors={["#f59e0b", "#d97706"]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                style={styles.buyBtnInner}
              >
                <Feather name="send" size={15} color="#000" />
                <Text style={styles.btnPrimaryText}>Buy Now — DM</Text>
              </LinearGradient>
            </TouchableOpacity>
          </Animated.View>
        </Animated.View>
      </LinearGradient>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  wrap: { marginBottom: 12 },
  card: {
    borderRadius: 22,
    padding: 20,
    overflow: "hidden",
    position: "relative",
  },
  topBar: {
    height: 3,
    borderRadius: 3,
    marginBottom: 18,
    marginHorizontal: -20,
    marginTop: -20,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 16,
  },
  titleRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    marginBottom: 6,
  },
  crown: { fontSize: 20 },
  title: {
    fontSize: 20,
    fontFamily: "Inter_700Bold",
  },
  priceRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  priceAmount: {
    fontSize: 32,
    fontFamily: "Inter_700Bold",
    letterSpacing: -1,
  },
  lifetimePill: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 20,
    borderWidth: 1,
  },
  lifetimeText: { fontSize: 11, fontFamily: "Inter_600SemiBold" },
  badge: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 10,
    alignItems: "center",
  },
  badgeText: {
    fontSize: 10,
    fontFamily: "Inter_700Bold",
    color: "#000",
    letterSpacing: 0.5,
    textAlign: "center",
  },
  divider: { height: 1, marginBottom: 16 },
  benefits: { gap: 12, marginBottom: 18 },
  benefitRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  benefitIcon: { fontSize: 16, width: 22, textAlign: "center" },
  benefitText: {
    flex: 1,
    fontSize: 14,
    fontFamily: "Inter_400Regular",
  },
  discountBox: {
    borderRadius: 14,
    borderWidth: 1,
    padding: 14,
    marginBottom: 12,
  },
  discountHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    marginBottom: 5,
  },
  discountTitle: {
    fontSize: 15,
    fontFamily: "Inter_700Bold",
  },
  discountDesc: {
    fontSize: 13,
    fontFamily: "Inter_400Regular",
    lineHeight: 18,
  },
  freeNote: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginBottom: 18,
  },
  freeText: {
    fontSize: 13,
    fontFamily: "Inter_500Medium",
  },
  buttons: { flexDirection: "row", gap: 10 },
  btn: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
    paddingVertical: 13,
    borderRadius: 13,
  },
  btnSecondary: { borderWidth: 1 },
  buyBtn: { flex: 1, borderRadius: 13, overflow: "hidden" },
  buyBtnInner: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 7,
    paddingVertical: 13,
    borderRadius: 13,
  },
  btnText: {
    fontSize: 14,
    fontFamily: "Inter_600SemiBold",
  },
  btnPrimaryText: {
    fontSize: 14,
    fontFamily: "Inter_700Bold",
    color: "#000",
  },
});
