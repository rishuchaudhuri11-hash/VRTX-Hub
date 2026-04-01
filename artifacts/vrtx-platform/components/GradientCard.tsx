import React from "react";
import { StyleSheet, TouchableOpacity, View, Text } from "react-native";
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
} from "react-native-reanimated";
import { LinearGradient } from "expo-linear-gradient";
import { useColors } from "@/hooks/useColors";

interface GradientCardProps {
  title: string;
  subtitle?: string;
  icon?: string;
  onPress?: () => void;
  accent?: string;
  badge?: string;
  children?: React.ReactNode;
}

export function GradientCard({ title, subtitle, icon, onPress, accent, badge, children }: GradientCardProps) {
  const colors = useColors();
  const scale = useSharedValue(1);

  const animStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const a = accent || colors.primary;

  return (
    <Animated.View style={styles.wrap}>
      <Animated.View style={animStyle}>
      <TouchableOpacity
        onPress={onPress}
        onPressIn={() => { scale.value = withSpring(0.97); }}
        onPressOut={() => { scale.value = withSpring(1); }}
        activeOpacity={0.85}
        style={styles.touch}
      >
        <LinearGradient
          colors={[`${a}10`, `${colors.card}ee`]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={[styles.card, { borderColor: `${a}28` }]}
        >
          <View style={styles.header}>
            {icon && (
              <View style={[styles.iconWrap, { backgroundColor: `${a}18` }]}>
                <Text style={styles.icon}>{icon}</Text>
              </View>
            )}
            <View style={styles.titleContainer}>
              <Text style={[styles.title, { color: colors.foreground }]}>{title}</Text>
              {subtitle && <Text style={[styles.subtitle, { color: colors.mutedForeground }]}>{subtitle}</Text>}
            </View>
            {badge && (
              <View style={[styles.badge, { backgroundColor: a }]}>
                <Text style={styles.badgeText}>{badge}</Text>
              </View>
            )}
          </View>
          {children}
        </LinearGradient>
      </TouchableOpacity>
      </Animated.View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  wrap: { marginBottom: 12 },
  touch: { borderRadius: 16 },
  card: {
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  iconWrap: {
    width: 44,
    height: 44,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },
  icon: { fontSize: 22 },
  titleContainer: { flex: 1 },
  title: {
    fontSize: 16,
    fontFamily: "Inter_600SemiBold",
  },
  subtitle: {
    fontSize: 13,
    fontFamily: "Inter_400Regular",
    marginTop: 2,
  },
  badge: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 8,
  },
  badgeText: {
    fontSize: 11,
    fontFamily: "Inter_600SemiBold",
    color: "#fff",
  },
});
