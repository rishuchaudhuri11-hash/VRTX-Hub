import React from "react";
import { StyleSheet, TouchableOpacity, Text, Linking } from "react-native";
import { Feather } from "@expo/vector-icons";
import { useColors } from "@/hooks/useColors";
import * as Haptics from "expo-haptics";

interface ContactButtonProps {
  label: string;
  url: string;
  accent?: string;
  icon?: keyof typeof Feather.glyphMap;
  variant?: "solid" | "outline";
}

export function ContactButton({ label, url, accent, icon = "send", variant = "solid" }: ContactButtonProps) {
  const colors = useColors();
  const color = accent || colors.primary;

  const handlePress = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    Linking.openURL(url);
  };

  return (
    <TouchableOpacity
      style={[
        styles.btn,
        variant === "solid"
          ? { backgroundColor: color }
          : { borderColor: color, borderWidth: 1.5, backgroundColor: `${color}15` },
      ]}
      onPress={handlePress}
      activeOpacity={0.78}
    >
      <Feather name={icon} size={18} color={variant === "solid" ? "#fff" : color} />
      <Text style={[styles.label, { color: variant === "solid" ? "#fff" : color }]}>{label}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  btn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    paddingVertical: 14,
    paddingHorizontal: 20,
    borderRadius: 14,
    flex: 1,
  },
  label: {
    fontSize: 15,
    fontFamily: "Inter_600SemiBold",
  },
});
