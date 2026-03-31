import React from "react";
import { StyleSheet, TouchableOpacity, View, Text, Linking } from "react-native";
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

  const handlePress = () => {
    Linking.openURL(url);
  };

  return (
    <TouchableOpacity
      style={[styles.row, { backgroundColor: colors.card, borderColor: colors.border }]}
      onPress={handlePress}
      activeOpacity={0.75}
    >
      <View style={[styles.iconBg, { backgroundColor: accent ? `${accent}22` : `${colors.primary}22` }]}>
        <Text style={styles.emoji}>{icon}</Text>
      </View>
      <View style={styles.content}>
        <Text style={[styles.name, { color: colors.foreground }]}>{name}</Text>
        <Text style={[styles.desc, { color: colors.mutedForeground }]} numberOfLines={1}>{description}</Text>
      </View>
      <Feather name="external-link" size={16} color={colors.mutedForeground} />
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "center",
    padding: 14,
    borderRadius: 14,
    marginBottom: 10,
    borderWidth: 1,
    gap: 12,
  },
  iconBg: {
    width: 44,
    height: 44,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },
  emoji: {
    fontSize: 22,
  },
  content: {
    flex: 1,
  },
  name: {
    fontSize: 15,
    fontFamily: "Inter_600SemiBold",
  },
  desc: {
    fontSize: 13,
    fontFamily: "Inter_400Regular",
    marginTop: 2,
  },
});
