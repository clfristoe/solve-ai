// screens/SavedScreen.js
import React, { useState, useCallback } from "react";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Alert,
} from "react-native";
import { useFocusEffect } from "@react-navigation/native";
import { getSavedGuides, deleteGuide } from "../services/storageService";
import { COLORS, FONTS, SPACING } from "../utils/theme";

export default function SavedScreen({ navigation }) {
  const [guides, setGuides] = useState([]);

  useFocusEffect(
    useCallback(() => {
      loadGuides();
    }, [])
  );

  async function loadGuides() {
    const data = await getSavedGuides();
    setGuides(data);
  }

  async function handleDelete(id) {
    Alert.alert("Remove this guide?", "It will be permanently deleted.", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Delete",
        style: "destructive",
        onPress: async () => {
          await deleteGuide(id);
          loadGuides();
        },
      },
    ]);
  }

  function formatDate(iso) {
    const date = new Date(iso);
    return date.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
  }

  if (guides.length === 0) {
    return (
      <View style={styles.empty}>
        <Text style={styles.emptyEmoji}>📂</Text>
        <Text style={styles.emptyTitle}>No saved guides yet</Text>
        <Text style={styles.emptySubtitle}>
          When you get an answer, it'll automatically be saved here so you can find it again.
        </Text>
        <TouchableOpacity style={styles.emptyButton} onPress={() => navigation.navigate("Home")}>
          <Text style={styles.emptyButtonText}>Ask your first question</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <FlatList
      style={styles.container}
      contentContainerStyle={styles.list}
      data={guides}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => (
        <TouchableOpacity
          style={styles.card}
          onPress={() => navigation.navigate("Result", { guide: item })}
        >
          <View style={styles.cardContent}>
            <Text style={styles.cardDate}>{formatDate(item.createdAt)}</Text>
            <Text style={styles.cardQuestion} numberOfLines={2}>
              {item.question}
            </Text>
            <Text style={styles.cardPreview} numberOfLines={2}>
              {item.answer}
            </Text>
          </View>
          <TouchableOpacity
            style={styles.deleteBtn}
            onPress={() => handleDelete(item.id)}
            hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
          >
            <Text style={styles.deleteBtnText}>✕</Text>
          </TouchableOpacity>
        </TouchableOpacity>
      )}
      ItemSeparatorComponent={() => <View style={{ height: SPACING.sm }} />}
    />
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  list: {
    padding: SPACING.lg,
    paddingBottom: SPACING.xl,
  },
  empty: {
    flex: 1,
    backgroundColor: COLORS.background,
    alignItems: "center",
    justifyContent: "center",
    padding: SPACING.xl,
  },
  emptyEmoji: { fontSize: 52, marginBottom: SPACING.md },
  emptyTitle: {
    fontSize: 22,
    fontWeight: "700",
    color: COLORS.text,
    fontFamily: FONTS.display,
    marginBottom: SPACING.sm,
  },
  emptySubtitle: {
    fontSize: 15,
    color: COLORS.textSecondary,
    textAlign: "center",
    lineHeight: 22,
    fontFamily: FONTS.body,
    marginBottom: SPACING.lg,
  },
  emptyButton: {
    backgroundColor: COLORS.primary,
    borderRadius: 14,
    paddingVertical: SPACING.sm,
    paddingHorizontal: SPACING.lg,
  },
  emptyButtonText: {
    fontSize: 16,
    fontWeight: "700",
    color: "#fff",
    fontFamily: FONTS.body,
  },
  card: {
    backgroundColor: COLORS.surface,
    borderRadius: 16,
    padding: SPACING.md,
    flexDirection: "row",
    alignItems: "flex-start",
    borderWidth: 1.5,
    borderColor: COLORS.border,
  },
  cardContent: { flex: 1, marginRight: SPACING.sm },
  cardDate: {
    fontSize: 11,
    color: COLORS.textLight,
    fontFamily: FONTS.body,
    marginBottom: 4,
    textTransform: "uppercase",
    letterSpacing: 0.5,
  },
  cardQuestion: {
    fontSize: 16,
    fontWeight: "600",
    color: COLORS.text,
    fontFamily: FONTS.body,
    marginBottom: 4,
    lineHeight: 22,
  },
  cardPreview: {
    fontSize: 14,
    color: COLORS.textSecondary,
    fontFamily: FONTS.body,
    lineHeight: 20,
  },
  deleteBtn: {
    padding: 4,
  },
  deleteBtnText: {
    fontSize: 14,
    color: COLORS.textLight,
  },
});
