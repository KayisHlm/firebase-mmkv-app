import { useEffect, useState } from 'react';
import { View, TextInput, Button, StyleSheet } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { getMahasiswa, updateMahasiswa } from '@/services/mahasiswa';

export default function EditMahasiswaPage() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const [nama, setNama] = useState('');
  const [nim, setNim] = useState('');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const load = async () => {
      setError('');
      const m = id ? await getMahasiswa(id) : null;
      if (!m) {
        setError('Data tidak ditemukan');
      } else {
        setNama(m.nama ?? '');
        setNim(m.nim ?? '');
      }
      setLoading(false);
    };
    load();
  }, [id]);

  const onSubmit = async () => {
    setError('');
    if (!id) return;
    if (!nama.trim() || !nim.trim()) {
      setError('Nama lengkap dan NIM wajib diisi');
      return;
    }
    setSaving(true);
    try {
      await updateMahasiswa(id, { nama: nama.trim(), nim: nim.trim() });
      router.replace('/database');
    } catch {
      setError('Gagal memperbarui data');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <ThemedView style={styles.center}>
        <ThemedText>Memuat...</ThemedText>
      </ThemedView>
    );
  }

  return (
    <ThemedView style={styles.container}>
      <ThemedText type="title" style={styles.title}>Ubah Mahasiswa</ThemedText>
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
        <Button title={saving ? 'Menyimpan...' : 'Simpan'} onPress={onSubmit} disabled={saving} />
      </View>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 24, alignItems: 'center', justifyContent: 'center' },
  title: { marginBottom: 12 },
  card: { width: '100%', maxWidth: 420, gap: 12 },
  input: { borderWidth: 1, borderColor: '#ccc', borderRadius: 10, paddingHorizontal: 14, paddingVertical: 12 },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center' },
});
