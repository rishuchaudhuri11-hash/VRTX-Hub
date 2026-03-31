import React from "react";
import {
  ScrollView,
  StyleSheet,
  Platform,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useColors } from "@/hooks/useColors";
import { SectionHeader } from "@/components/SectionHeader";
import { VipCard } from "@/components/VipCard";

export default function VipScreen() {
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
        title="VIP Membership"
        subtitle="All-in-one premium access at the best price"
        accent="#f59e0b"
      />
      <VipCard />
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
});
