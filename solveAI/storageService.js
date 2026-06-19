// services/storageService.js
import AsyncStorage from "@react-native-async-storage/async-storage";

const GUIDES_KEY = "tapguide_saved_guides";

/**
 * Returns all saved guides, newest first.
 */
export async function getSavedGuides() {
  try {
    const raw = await AsyncStorage.getItem(GUIDES_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

/**
 * Saves a new guide to local storage.
 * @param {{ question: string, answer: string, imageUri?: string }} guide
 */
export async function saveGuide(guide) {
  try {
    const existing = await getSavedGuides();
    const newGuide = {
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
      ...guide,
    };
    await AsyncStorage.setItem(GUIDES_KEY, JSON.stringify([newGuide, ...existing]));
    return newGuide;
  } catch (e) {
    throw new Error("Could not save guide.");
  }
}

/**
 * Deletes a guide by ID.
 */
export async function deleteGuide(id) {
  try {
    const existing = await getSavedGuides();
    const updated = existing.filter((g) => g.id !== id);
    await AsyncStorage.setItem(GUIDES_KEY, JSON.stringify(updated));
  } catch {
    throw new Error("Could not delete guide.");
  }
}
