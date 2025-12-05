import { View, StyleSheet } from 'react-native';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { useAuth } from '@/contexts/AuthContext';
import { Fonts } from '@/constants/theme';

export default function Success() {
  const { user } = useAuth();

  return (
    <ThemedView style={styles.container}>
      <View style={styles.badge}>
        <ThemedText type="title" style={styles.title}>Login Berhasil!</ThemedText>
      </View>

      <ThemedText type="subtitle" style={styles.subtitle}>
        Selamat datang{user?.email ? `, ${user.email}` : ''}
      </ThemedText>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    width: '100%',
    height: '100%',
    padding: 24,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 16,
  },
  badge: {
    paddingVertical: 20,
    paddingHorizontal: 28,
    borderRadius: 16,
    borderWidth: 2,
    borderColor: '#0a7ea4',
    alignItems: 'center',
    gap: 8,
  },
  title: {
    fontFamily: Fonts.rounded,
    textAlign: 'center',
  },
  subtitle: {
    textAlign: 'center',
  },
  copy: {
    textAlign: 'center',
    maxWidth: 320,
  },
});