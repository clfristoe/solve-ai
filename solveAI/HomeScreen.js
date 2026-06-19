// screens/HomeScreen.js
import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  ScrollView,
  ActivityIndicator,
  Alert,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import * as ImagePicker from "expo-image-picker";
import * as FileSystem from "expo-file-system";
import { analyzeScreenshot, answerQuestion } from "../services/claudeService";
import { saveGuide } from "../services/storageService";
import { COLORS, FONTS, SPACING } from "../utils/theme";

export default function HomeScreen({ navigation }) {
  const [question, setQuestion] = useState("");
  const [loading, setLoading] = useState(false);
  const [loadingMessage, setLoadingMessage] = useState("");

  async function handleScreenshot() {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== "granted") {
      Alert.alert("Permission needed", "Please allow photo access so you can upload screenshots.");
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      quality: 0.8,
      base64: false,
    });

    if (result.canceled) return;

    const uri = result.assets[0].uri;
    setLoading(true);
    setLoadingMessage("Reading your screenshot...");

    try {
      const base64 = await FileSystem.readAsStringAsync(uri, {
        encoding: FileSystem.EncodingType.Base64,
      });

      setLoadingMessage("Figuring out what's on screen...");
      const answer = await analyzeScreenshot(base64, "image/jpeg", question);

      const guide = await saveGuide({
        question: question || "Screenshot analysis",
        answer,
        imageUri: uri,
      });

      navigation.navigate("Result", { guide });
    } catch (e) {
      Alert.alert("Something went wrong", e.message || "Please try again.");
    } finally {
      setLoading(false);
      setLoadingMessage("");
      setQuestion("");
    }
  }

  async function handleTakePhoto() {
    const { status } = await ImagePicker.requestCameraPermissionsAsync();
    if (status !== "granted") {
      Alert.alert("Permission needed", "Please allow camera access to take a photo of your screen.");
      return;
    }

    const result = await ImagePicker.launchCameraAsync({
      quality: 0.8,
      base64: false,
    });

    if (result.canceled) return;

    const uri = result.assets[0].uri;
    setLoading(true);
    setLoadingMessage("Reading your photo...");

    try {
      const base64 = await FileSystem.readAsStringAsync(uri, {
        encoding: FileSystem.EncodingType.Base64,
      });

      setLoadingMessage("Figuring out what's on screen...");
      const answer = await analyzeScreenshot(base64, "image/jpeg", question);

      const guide = await saveGuide({
        question: question || "Photo analysis",
        answer,
        imageUri: uri,
      });

      navigation.navigate("Result", { guide });
    } catch (e) {
      Alert.alert("Something went wrong", e.message || "Please try again.");
    } finally {
      setLoading(false);
      setLoadingMessage("");
      setQuestion("");
    }
  }

  async function handleAskQuestion() {
    if (!question.trim()) {
      Alert.alert("Type a question first", 'For example: "How do I turn off notifications in Instagram?"');
      return;
    }

    setLoading(true);
    setLoadingMessage("Finding your answer...");

    try {
      const answer = await answerQuestion(question);
      const guide = await saveGuide({ question, answer });
      navigation.navigate("Result", { guide });
    } catch (e) {
      Alert.alert("Something went wrong", e.message || "Please try again.");
    } finally {
      setLoading(false);
      setLoadingMessage("");
      setQuestion("");
    }
  }

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={COLORS.primary} />
        <Text style={styles.loadingText}>{loadingMessage}</Text>
      </View>
    );
  }

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.emoji}>🧭</Text>
          <Text style={styles.title}>TapGuide</Text>
          <Text style={styles.subtitle}>Confused by an app or website?{"\n"}We'll walk you through it.</Text>
        </View>

        {/* Question Input */}
        <View style={styles.section}>
          <Text style={styles.sectionLabel}>What are you trying to do?</Text>
          <TextInput
            style={styles.input}
            placeholder='e.g. "How do I cancel my Netflix subscription?"'
            placeholderTextColor={COLORS.textLight}
            value={question}
            onChangeText={setQuestion}
            multiline
            returnKeyType="done"
          />
        </View>

        {/* Action Buttons */}
        <View style={styles.section}>
          <Text style={styles.sectionLabel}>Choose how to get help</Text>

          <TouchableOpacity style={styles.primaryButton} onPress={handleAskQuestion}>
            <Text style={styles.primaryButtonIcon}>💬</Text>
            <View>
              <Text style={styles.primaryButtonText}>Ask a Question</Text>
              <Text style={styles.primaryButtonSub}>Type what you're trying to do</Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity style={styles.secondaryButton} onPress={handleScreenshot}>
            <Text style={styles.secondaryButtonIcon}>🖼️</Text>
            <View>
              <Text style={styles.secondaryButtonText}>Upload a Screenshot</Text>
              <Text style={styles.secondaryButtonSub}>Pick a photo from your library</Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity style={styles.secondaryButton} onPress={handleTakePhoto}>
            <Text style={styles.secondaryButtonIcon}>📷</Text>
            <View>
              <Text style={styles.secondaryButtonText}>Take a Photo</Text>
              <Text style={styles.secondaryButtonSub}>Point your camera at the screen</Text>
            </View>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: COLORS.background,
    paddingHorizontal: SPACING.lg,
    paddingBottom: SPACING.xl,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: COLORS.background,
    gap: SPACING.md,
  },
  loadingText: {
    fontSize: 17,
    color: COLORS.textSecondary,
    fontFamily: FONTS.body,
  },
  header: {
    alignItems: "center",
    paddingTop: SPACING.xl,
    paddingBottom: SPACING.lg,
  },
  emoji: {
    fontSize: 52,
    marginBottom: SPACING.sm,
  },
  title: {
    fontSize: 34,
    fontWeight: "700",
    color: COLORS.primary,
    fontFamily: FONTS.display,
    letterSpacing: -0.5,
  },
  subtitle: {
    fontSize: 16,
    color: COLORS.textSecondary,
    textAlign: "center",
    lineHeight: 24,
    marginTop: SPACING.sm,
    fontFamily: FONTS.body,
  },
  section: {
    marginBottom: SPACING.lg,
  },
  sectionLabel: {
    fontSize: 13,
    fontWeight: "600",
    color: COLORS.textLight,
    textTransform: "uppercase",
    letterSpacing: 0.8,
    marginBottom: SPACING.sm,
    fontFamily: FONTS.body,
  },
  input: {
    backgroundColor: COLORS.surface,
    borderRadius: 14,
    padding: SPACING.md,
    fontSize: 16,
    color: COLORS.text,
    minHeight: 80,
    textAlignVertical: "top",
    lineHeight: 24,
    fontFamily: FONTS.body,
    borderWidth: 1.5,
    borderColor: COLORS.border,
  },
  primaryButton: {
    backgroundColor: COLORS.primary,
    borderRadius: 16,
    padding: SPACING.md,
    flexDirection: "row",
    alignItems: "center",
    gap: SPACING.md,
    marginBottom: SPACING.sm,
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },
  primaryButtonIcon: { fontSize: 28 },
  primaryButtonText: {
    fontSize: 17,
    fontWeight: "700",
    color: "#fff",
    fontFamily: FONTS.body,
  },
  primaryButtonSub: {
    fontSize: 13,
    color: "rgba(255,255,255,0.75)",
    marginTop: 2,
    fontFamily: FONTS.body,
  },
  secondaryButton: {
    backgroundColor: COLORS.surface,
    borderRadius: 16,
    padding: SPACING.md,
    flexDirection: "row",
    alignItems: "center",
    gap: SPACING.md,
    marginBottom: SPACING.sm,
    borderWidth: 1.5,
    borderColor: COLORS.border,
  },
  secondaryButtonIcon: { fontSize: 28 },
  secondaryButtonText: {
    fontSize: 17,
    fontWeight: "600",
    color: COLORS.text,
    fontFamily: FONTS.body,
  },
  secondaryButtonSub: {
    fontSize: 13,
    color: COLORS.textLight,
    marginTop: 2,
    fontFamily: FONTS.body,
  },
});
