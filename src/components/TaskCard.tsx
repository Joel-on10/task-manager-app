import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { colors } from "../theme/colors";
import { Task } from "../data/tasks";

export default function TaskCard({ item }: { item: Task }) {
  const isDone = item.progress >= 1;

  return (
    <TouchableOpacity style={styles.card} activeOpacity={0.85}>
      <View style={{ flex: 1 }}>
        <Text style={styles.title}>{item.title}</Text>
        <Text style={styles.time}>{item.time}</Text>
      </View>
      <View style={[styles.statusCircle, isDone && styles.statusCircleDone]}>
        {isDone ? (
          <Ionicons name="checkmark" size={16} color="#FFFFFF" />
        ) : (
          <Text style={styles.percentText}>{Math.round(item.progress * 100)}%</Text>
        )}
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: colors.taskCardBg,
    borderWidth: 1,
    borderColor: colors.taskCardBorder,
    borderRadius: 18,
    paddingVertical: 18,
    paddingHorizontal: 18,
    marginBottom: 14,
  },
  title: {
    fontSize: 15,
    fontWeight: "700",
    color: colors.textPrimary,
  },
  time: {
    fontSize: 12,
    color: colors.textSecondary,
    marginTop: 4,
  },
  statusCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    borderWidth: 1.5,
    borderColor: colors.accentOrange,
    alignItems: "center",
    justifyContent: "center",
  },
  statusCircleDone: {
    backgroundColor: colors.accentOrange,
  },
  percentText: {
    fontSize: 10,
    fontWeight: "700",
    color: colors.accentOrange,
  },
});
