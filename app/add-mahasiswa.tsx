import { useState } from 'react';
import { View, TextInput, Button, StyleSheet } from 'react-native';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { useRouter } from 'expo-router';
import { createMahasiswa } from '@/services/mahasiswa';

export default function AddMahasiswaPage() {
  const router = useRouter();
  const [nama, setNama] = useState('');
  const [nim, setNim] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const onSubmit = async () => {
    setError('');
    if (!nama.trim() || !nim.trim()) {
      setError('Nama lengkap dan NIM wajib diisi');
      return;
    }
    setLoading(true);
    try {
      await createMahasiswa({ nama: nama.trim(), nim: nim.trim() });
      router.replace('/database');
    } catch {
      setError('Gagal menambahkan data');
    } finally {
      setLoading(false);
    }
  };

  return (
    <ThemedView style={styles.container}>
      <ThemedText type="title" style={styles.title}>Tambah Mahasiswa</ThemedText>
      <View style={styles.card}>
        <TextInput
          style={styles.input}
          placeholder="Nama lengkap"
          value={nama}
          onChangeText={setNama}
        />
        <TextInput
          style={styles.input}
          placeholder="NIM"
          value={nim}
          onChangeText={setNim}
          keyboardType="number-pad"
        />
        {error ? <ThemedText>{error}</ThemedText> : null}
        <Button title={loading ? 'Menyimpan...' : 'Simpan'} onPress={onSubmit} disabled={loading} />
      </View>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 24, alignItems: 'center', justifyContent: 'center' },
  title: { marginBottom: 12 },
  card: { width: '100%', maxWidth: 420, gap: 12 },
  input: { borderWidth: 1, borderColor: '#ccc', borderRadius: 10, paddingHorizontal: 14, paddingVertical: 12 },
});
