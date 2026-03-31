import React from "react";
import { StyleSheet, TouchableOpacity, View, Text } from "react-native";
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

  return (
    <TouchableOpacity
      style={[styles.card, { backgroundColor: colors.card, borderColor: accent || colors.border }]}
      onPress={onPress}
      activeOpacity={0.75}
    >
      <View style={styles.header}>
        {icon && (
          <Text style={[styles.icon, { color: accent || colors.primary }]}>{icon}</Text>
        )}
        <View style={styles.titleContainer}>
          <Text style={[styles.title, { color: colors.foreground }]}>{title}</Text>
          {subtitle && <Text style={[styles.subtitle, { color: colors.mutedForeground }]}>{subtitle}</Text>}
        </View>
        {badge && (
          <View style={[styles.badge, { backgroundColor: accent || colors.primary }]}>
            <Text style={styles.badgeText}>{badge}</Text>
          </View>
        )}
      </View>
      {children}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  icon: {
    fontSize: 28,
  },
  titleContainer: {
    flex: 1,
  },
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
