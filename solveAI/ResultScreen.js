// screens/ResultScreen.js
import React from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  Share,
  Alert,
} from "react-native";
import { deleteGuide } from "../services/storageService";
import { COLORS, FONTS, SPACING } from "../utils/theme";

export default function ResultScreen({ route, navigation }) {
  const { guide } = route.params;

  async function handleShare() {
    try {
      await Share.share({
        message: `TapGuide Answer\n\n❓ ${guide.question}\n\n${guide.answer}`,
        title: "TapGuide — Step-by-step help",
      });
    } catch (e) {
      Alert.alert("Couldn't share", e.message);
    }
  }

  async function handleDelete() {
    Alert.alert("Remove this guide?", "It will be deleted from your saved guides.", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Delete",
        style: "destructive",
        onPress: async () => {
          await deleteGuide(guide.id);
          navigation.navigate("Saved");
        },
      },
    ]);
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      {/* Question */}
      <View style={styles.questionCard}>
        <Text style={styles.questionLabel}>Your question</Text>
        <Text style={styles.questionText}>{guide.question}</Text>
      </View>

      {/* Screenshot if present */}
      {guide.imageUri && (
        <View style={styles.imageContainer}>
          <Text style={styles.sectionLabel}>Screenshot</Text>
          <Image source={{ uri: guide.imageUri }} style={styles.screenshot} resizeMode="contain" />
        </View>
      )}

      {/* Answer */}
      <View style={styles.answerCard}>
        <Text style={styles.answerLabel}>Here's what to do</Text>
        <Text style={styles.answerText}>{guide.answer}</Text>
      </View>

      {/* Actions */}
      <View style={styles.actions}>
        <TouchableOpacity style={styles.shareButton} onPress={handleShare}>
          <Text style={styles.shareButtonText}>📤  Share these steps</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.homeButton} onPress={() => navigation.navigate("Home")}>
          <Text style={styles.homeButtonText}>Ask another question</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.deleteButton} onPress={handleDelete}>
          <Text style={styles.deleteButtonText}>Remove from saved</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  content: {
    padding: SPACING.lg,
    paddingBottom: SPACING.xl,
  },
  questionCard: {
    backgroundColor: COLORS.primaryLight,
    borderRadius: 16,
    padding: SPACING.md,
    marginBottom: SPACING.md,
  },
  questionLabel: {
    fontSize: 11,
    fontWeight: "700",
    color: COLORS.primary,
    textTransform: "uppercase",
    letterSpacing: 1,
    marginBottom: 4,
    fontFamily: FONTS.body,
  },
  questionText: {
    fontSize: 17,
    color: COLORS.text,
    lineHeight: 24,
    fontFamily: FONTS.body,
    fontWeight: "500",
  },
  imageContainer: {
    marginBottom: SPACING.md,
  },
  sectionLabel: {
    fontSize: 11,
    fontWeight: "700",
    color: COLORS.textLight,
    textTransform: "uppercase",
    letterSpacing: 1,
    marginBottom: SPACING.sm,
    fontFamily: FONTS.body,
  },
  screenshot: {
    width: "100%",
    height: 220,
    borderRadius: 12,
    backgroundColor: COLORS.surface,
  },
  answerCard: {
    backgroundColor: COLORS.surface,
    borderRadius: 16,
    padding: SPACING.md,
    borderWidth: 1.5,
    borderColor: COLORS.border,
    marginBottom: SPACING.lg,
  },
  answerLabel: {
    fontSize: 11,
    fontWeight: "700",
    color: COLORS.textLight,
    textTransform: "uppercase",
    letterSpacing: 1,
    marginBottom: SPACING.sm,
    fontFamily: FONTS.body,
  },
  answerText: {
    fontSize: 16,
    color: COLORS.text,
    lineHeight: 26,
    fontFamily: FONTS.body,
  },
  actions: {
    gap: SPACING.sm,
  },
  shareButton: {
    backgroundColor: COLORS.primary,
    borderRadius: 14,
    padding: SPACING.md,
    alignItems: "center",
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 8,
    elevation: 4,
  },
  shareButtonText: {
    fontSize: 16,
    fontWeight: "700",
    color: "#fff",
    fontFamily: FONTS.body,
  },
  homeButton: {
    backgroundColor: COLORS.surface,
    borderRadius: 14,
    padding: SPACING.md,
    alignItems: "center",
    borderWidth: 1.5,
    borderColor: COLORS.border,
  },
  homeButtonText: {
    fontSize: 16,
    fontWeight: "600",
    color: COLORS.text,
    fontFamily: FONTS.body,
  },
  deleteButton: {
    padding: SPACING.sm,
    alignItems: "center",
  },
  deleteButtonText: {
    fontSize: 14,
    color: COLORS.danger,
    fontFamily: FONTS.body,
  },
});
