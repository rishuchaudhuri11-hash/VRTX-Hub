import React from "react";
import { StyleSheet, TouchableOpacity, View, Text, Linking } from "react-native";
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
} from "react-native-reanimated";
import { LinearGradient } from "expo-linear-gradient";
import { Feather } from "@expo/vector-icons";
import { useColors } from "@/hooks/useColors";

interface ChannelRowProps {
  name: string;
  description: string;
  url: string;
  icon: string;
  accent?: string;
}

export function ChannelRow({ name, description, url, icon, accent }: ChannelRowProps) {
  const colors = useColors();
  const scale = useSharedValue(1);
  const a = accent || colors.primary;

  const animStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  return (
    <Animated.View style={styles.wrap}>
      <Animated.View style={animStyle}>
      <TouchableOpacity
        onPress={() => Linking.openURL(url)}
        onPressIn={() => { scale.value = withSpring(0.97); }}
        onPressOut={() => { scale.value = withSpring(1); }}
        activeOpacity={0.85}
        style={styles.touch}
      >
        <LinearGradient
          colors={[`${a}10`, `${colors.card}f0`]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={[styles.row, { borderColor: `${a}28` }]}
        >
          <View style={[styles.iconBg, { backgroundColor: `${a}18` }]}>
            <Text style={styles.emoji}>{icon}</Text>
          </View>
          <View style={styles.content}>
            <Text style={[styles.name, { color: colors.foreground }]}>{name}</Text>
            <Text style={[styles.desc, { color: colors.mutedForeground }]} numberOfLines={1}>
              {description}
            </Text>
          </View>
          <View style={[styles.joinBtn, { backgroundColor: `${a}18`, borderColor: `${a}30` }]}>
            <Feather name="external-link" size={13} color={a} />
            <Text style={[styles.joinText, { color: a }]}>Join</Text>
          </View>
        </LinearGradient>
      </TouchableOpacity>
      </Animated.View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  wrap: { marginBottom: 10 },
  touch: { borderRadius: 16 },
  row: {
    flexDirection: "row",
    alignItems: "center",
    padding: 14,
    borderRadius: 16,
    borderWidth: 1,
    gap: 12,
  },
  iconBg: {
    width: 46,
    height: 46,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
  },
  emoji: { fontSize: 22 },
  content: { flex: 1 },
  name: {
    fontSize: 15,
    fontFamily: "Inter_600SemiBold",
    marginBottom: 2,
  },
  desc: {
    fontSize: 12,
    fontFamily: "Inter_400Regular",
  },
  joinBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 10,
    borderWidth: 1,
  },
  joinText: { fontSize: 12, fontFamily: "Inter_600SemiBold" },
});
