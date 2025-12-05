import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Colors, Fonts } from '@/constants/theme';
import { useAuth } from '@/contexts/AuthContext';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { deleteMahasiswa, fetchMahasiswaList, Mahasiswa, subscribeMahasiswaList } from '@/services/mahasiswa';
import { Link, useNavigation, useRouter } from 'expo-router';
import { useEffect, useLayoutEffect, useState } from 'react';
import { FlatList, RefreshControl, StyleSheet, TouchableOpacity, View } from 'react-native';

export default function DatabasePage() {
  const { user, logout } = useAuth();
  const router = useRouter();
  const navigation = useNavigation();
  const [items, setItems] = useState<Mahasiswa[]>([]);
  const [refreshing, setRefreshing] = useState(false);
  const [loading, setLoading] = useState(true);
  const theme = useColorScheme() ?? 'light';

  const load = async () => {
    setRefreshing(true);
    try {
      const data = await fetchMahasiswaList();
      setItems(data);
    } finally {
      setRefreshing(false);
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!user) return;
    const unsub = subscribeMahasiswaList((list) => {
      setItems(list);
      setLoading(false);
    });
    return () => unsub();
  }, [user]);

  useLayoutEffect(() => {
    if (!user) return;
    navigation.setOptions({
      headerTitle: 'Database Mahasiswa',
      headerLeft: () => (
        <ThemedText
          type="link"
          onPress={async () => { await logout(); router.replace('/'); }}
        >
          Logout
        </ThemedText>
      ),
    });
  }, [navigation, theme, user, logout, router]);

  if (!user) {
    return (
      <ThemedView style={styles.center}>
        <ThemedText>Silakan login terlebih dahulu</ThemedText>
      </ThemedView>
    );
  }


  return (
    <ThemedView style={styles.container}>
      <ThemedText style={styles.welcome}>Welcome, {user?.email ?? 'user'}</ThemedText>
      
      <Link href="/add-mahasiswa" style={[styles.addButton, { borderColor: Colors[theme].tint }]}> 
        <ThemedText type="defaultSemiBold">+ Tambah Mahasiswa</ThemedText>
      </Link>
      {loading ? (
        <View style={styles.center}><ThemedText>Memuat...</ThemedText></View>
      ) : items.length === 0 ? (
        <View style={styles.center}><ThemedText>Belum ada data</ThemedText></View>
      ) : (
        <FlatList
          data={items}
          keyExtractor={(item) => item.id ?? item.nim}
          refreshControl={<RefreshControl refreshing={refreshing} onRefresh={load} />}
          ItemSeparatorComponent={() => <View style={{ height: 12 }} />}
          contentContainerStyle={styles.list}
          renderItem={({ item }) => (
            <View style={styles.card}>
              <View style={[styles.avatar, { borderColor: Colors[theme].tint }]}> 
                <ThemedText type="defaultSemiBold">
                  {(item.nama?.trim()?.[0] ?? item.nim?.trim()?.[0] ?? '?').toUpperCase()}
                </ThemedText>
              </View>
              <View style={styles.cardBody}>
                <ThemedText type="defaultSemiBold">{item.nama}</ThemedText>
                <ThemedText style={[styles.nim, { color: Colors[theme].icon }]}>{item.nim}</ThemedText>
              </View>
              {item.id ? (
                <View style={styles.rowActions}>
                  <Link href={`/edit-mahasiswa/${item.id}`} style={styles.editBtn}>
                    <ThemedText type="link">Edit</ThemedText>
                  </Link>
                  <TouchableOpacity
                    onPress={async () => { await deleteMahasiswa(item.id!); }}
                    style={styles.deleteBtn}
                  >
                    <ThemedText type="defaultSemiBold" lightColor="#c00" darkColor="#f55">Hapus</ThemedText>
                  </TouchableOpacity>
                </View>
              ) : null}
            </View>
          )}
        />
      )}
      <Link href="/add-user" style={styles.fabAddUser}>
        <ThemedText type="defaultSemiBold" lightColor="#fff" darkColor="#000">Tambah User</ThemedText>
      </Link>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 24 },
  headerRow: { },
  title: { },
  addButton: { alignSelf: 'center', marginBottom: 16, paddingHorizontal: 16, paddingVertical: 10, borderRadius: 12, borderWidth: 2 },
  list: { paddingBottom: 24 },
  card: { flexDirection: 'row', gap: 12, padding: 14, borderRadius: 14, borderWidth: 1, borderColor: '#e3e3e3', alignItems: 'center', shadowColor: '#000', shadowOpacity: 0.06, shadowRadius: 8, shadowOffset: { width: 0, height: 4 }, elevation: 2 },
  avatar: { width: 44, height: 44, borderRadius: 22, alignItems: 'center', justifyContent: 'center', borderWidth: 2 },
  cardBody: { flex: 1 },
  editBtn: { paddingHorizontal: 8, paddingVertical: 6 },
  rowActions: { flexDirection: 'row', gap: 8 },
  deleteBtn: { paddingHorizontal: 8, paddingVertical: 6, borderRadius: 8, borderWidth: 1, borderColor: '#f0c0c0' },
  logout: {},
  nim: { fontFamily: Fonts.mono },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  welcome: { alignSelf: 'center', marginBottom: 8 },
  fabAddUser: { position: 'absolute', bottom: 24, alignSelf: 'center', paddingHorizontal: 16, paddingVertical: 12, borderRadius: 999, borderWidth: 2, borderColor: '#000', backgroundColor: '#0a7ea4' },
});
