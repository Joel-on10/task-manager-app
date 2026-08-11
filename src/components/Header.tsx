import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { colors } from "../theme/colors";

type Props = {
  name: string;
  taskCount: number;
};

export default function Header({ name, taskCount }: Props) {
  return (
    <View style={styles.row}>
      <View>
        <Text style={styles.greeting}>Hello , {name}</Text>
        <Text style={styles.subtitle}>{taskCount} tasks today</Text>
      </View>
      <View style={styles.avatar}>
        <Ionicons name="person" size={22} color="#7A5B2E" />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 20,
  },
  greeting: {
    fontSize: 26,
    fontWeight: "700",
    color: colors.textPrimary,
  },
  subtitle: {
    fontSize: 13,
    color: colors.textSecondary,
    marginTop: 2,
  },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: colors.avatarBg,
    alignItems: "center",
    justifyContent: "center",
  },
});
