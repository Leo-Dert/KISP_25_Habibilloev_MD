import { useState } from 'react';
import { Image, Pressable, StyleSheet, View } from 'react-native';
import { Link } from 'expo-router';
import * as ImagePicker from 'expo-image-picker';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';

type Sticker = { emoji: string; x: number; y: number };

const EMOJI_OPTIONS = ['😀', '😎', '🔥'];

export default function StickerScreen() {
  const [imageUri, setImageUri] = useState<string | null>(null);
  const [stickers, setStickers] = useState<Sticker[]>([]);

  const pickImageAsync = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      allowsEditing: true,
      quality: 1,
    });
    if (!result.canceled) {
      setImageUri(result.assets[0].uri);
    }
  };

  const addSticker = (emoji: string) => {
    if (!imageUri) return;
    setStickers([
      ...stickers,
      { emoji, x: Math.random() * 200, y: Math.random() * 300 },
    ]);
  };

  return (
    <ThemedView style={styles.container}>
      <ThemedText type="title">Sticker Screen</ThemedText>

      {imageUri ? (
        <View style={styles.imageContainer}>
          <Image source={{ uri: imageUri }} style={styles.image} />
          {stickers.map((s, i) => (
            <ThemedText key={i} style={[styles.sticker, { left: s.x, top: s.y }]}>
              {s.emoji}
            </ThemedText>
          ))}
        </View>
      ) : (
        <Pressable style={styles.button} onPress={pickImageAsync}>
          <ThemedText type="link">Choose a photo</ThemedText>
        </Pressable>
      )}

      <View style={styles.emojiRow}>
        {EMOJI_OPTIONS.map((emoji) => (
          <Pressable key={emoji} style={styles.emojiButton} onPress={() => addSticker(emoji)}>
            <ThemedText type="title">{emoji}</ThemedText>
          </Pressable>
        ))}
      </View>

      <Link href="/" style={styles.link}>
        <ThemedText type="link">← Back to Home</ThemedText>
      </Link>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 16,
    padding: 24,
  },
  imageContainer: {
    width: 300,
    height: 300,
    borderRadius: 18,
    overflow: 'hidden',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  sticker: {
    position: 'absolute',
    fontSize: 40,
  },
  button: {
    padding: 16,
    borderRadius: 12,
    backgroundColor: 'rgba(0, 100, 255, 0.1)',
  },
  emojiRow: {
    flexDirection: 'row',
    gap: 12,
  },
  emojiButton: {
    padding: 8,
    borderRadius: 12,
    backgroundColor: 'rgba(0, 0, 0, 0.05)',
  },
  link: {
    marginTop: 12,
  },
});



