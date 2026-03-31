import React from "react";
import { StyleSheet, View, Text, TouchableOpacity, Linking } from "react-native";
import { Feather } from "@expo/vector-icons";
import { useColors } from "@/hooks/useColors";

const VIP_BENEFITS = [
  "3000+ Courses included",
  "1,50,000+ Reels access",
  "Premium packs & tools",
  "Indian + Foreign courses",
  "Lifetime access guaranteed",
  "Free future content updates",
];

export function VipCard() {
  const colors = useColors();

  const openVipLink = () => {
    Linking.openURL("https://t.me/+AdHVP88xPS4wY2M1");
  };

  const dmToBuy = () => {
    Linking.openURL("https://t.me/fly_vx");
  };

  return (
    <View style={[styles.card, { borderColor: colors.gold }]}>
      <View style={styles.topGradient} />

      <View style={styles.header}>
        <View>
          <View style={styles.titleRow}>
            <Text style={styles.crown}>👑</Text>
            <Text style={[styles.title, { color: colors.gold }]}>VIP Membership</Text>
          </View>
          <Text style={[styles.price, { color: "#fff" }]}>
            <Text style={[styles.priceAmount, { color: colors.gold }]}>₹999</Text>
            {"  "}
            <Text style={[styles.priceStrike, { color: colors.mutedForeground }]}>only</Text>
          </Text>
        </View>
        <View style={[styles.badge, { backgroundColor: colors.gold }]}>
          <Text style={styles.badgeText}>BEST VALUE</Text>
        </View>
      </View>

      <View style={styles.benefits}>
        {VIP_BENEFITS.map((benefit, i) => (
          <View key={i} style={styles.benefitRow}>
            <Feather name="check-circle" size={16} color={colors.gold} />
            <Text style={[styles.benefitText, { color: colors.foreground }]}>{benefit}</Text>
          </View>
        ))}
      </View>

      <View style={[styles.discountBox, { backgroundColor: `${colors.gold}18`, borderColor: `${colors.gold}44` }]}>
        <Text style={[styles.discountTitle, { color: colors.gold }]}>Get 40% Discount!</Text>
        <Text style={[styles.discountDesc, { color: colors.mutedForeground }]}>
          Bring 1 new buyer  OR  Get 20 new members on main channel
        </Text>
      </View>

      <View style={styles.freeNote}>
        <Feather name="gift" size={15} color={colors.accent} />
        <Text style={[styles.freeText, { color: colors.accent }]}>
          Free first lectures of all courses included
        </Text>
      </View>

      <View style={styles.buttons}>
        <TouchableOpacity
          style={[styles.btn, styles.btnSecondary, { borderColor: colors.gold }]}
          onPress={openVipLink}
          activeOpacity={0.75}
        >
          <Feather name="info" size={15} color={colors.gold} />
          <Text style={[styles.btnText, { color: colors.gold }]}>View Details</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.btn, styles.btnPrimary, { backgroundColor: colors.gold }]}
          onPress={dmToBuy}
          activeOpacity={0.8}
        >
          <Feather name="send" size={15} color="#000" />
          <Text style={[styles.btnPrimaryText]}>Buy Now — DM</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 20,
    borderWidth: 1.5,
    padding: 20,
    marginBottom: 12,
    backgroundColor: "#0f0f1c",
    overflow: "hidden",
  },
  topGradient: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    height: 2,
    backgroundColor: "#f59e0b",
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 18,
  },
  titleRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    marginBottom: 4,
  },
  crown: {
    fontSize: 20,
  },
  title: {
    fontSize: 20,
    fontFamily: "Inter_700Bold",
  },
  price: {
    fontSize: 14,
    fontFamily: "Inter_400Regular",
  },
  priceAmount: {
    fontSize: 28,
    fontFamily: "Inter_700Bold",
  },
  priceStrike: {
    fontSize: 13,
    fontFamily: "Inter_400Regular",
  },
  badge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
  },
  badgeText: {
    fontSize: 10,
    fontFamily: "Inter_700Bold",
    color: "#000",
    letterSpacing: 0.5,
  },
  benefits: {
    gap: 10,
    marginBottom: 18,
  },
  benefitRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  benefitText: {
    fontSize: 14,
    fontFamily: "Inter_400Regular",
  },
  discountBox: {
    borderRadius: 12,
    borderWidth: 1,
    padding: 12,
    marginBottom: 12,
  },
  discountTitle: {
    fontSize: 15,
    fontFamily: "Inter_700Bold",
    marginBottom: 4,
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
  buttons: {
    flexDirection: "row",
    gap: 10,
  },
  btn: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
    paddingVertical: 12,
    borderRadius: 12,
  },
  btnSecondary: {
    borderWidth: 1,
  },
  btnPrimary: {},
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
