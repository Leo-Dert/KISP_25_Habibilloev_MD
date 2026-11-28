import { Link } from 'expo-router';
import { StyleSheet } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';

export default function HomeScreen() {
  return (
    <ThemedView style={styles.container}>
      <ThemedText type="title">Welcome!</ThemedText>
      <ThemedText>This is the first page of your app.</ThemedText>
      <Link href="/about" style={styles.link}>
        <ThemedText type="link">Go to About page</ThemedText>
      </Link>
      <Link href="/sticker" style={styles.link}>
        <ThemedText type="link">Go to Sticker screen</ThemedText>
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
  },
  link: {
    marginTop: 24,
  },
});
