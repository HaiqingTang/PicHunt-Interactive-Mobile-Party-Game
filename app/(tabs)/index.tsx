import { ImageBackground, View, Text, StyleSheet, Pressable } from 'react-native';
import { useRouter, Link } from 'expo-router';
import BG from '../../assets/images/background.png';

export default function Home() {
  const router = useRouter();

  return (
    <ImageBackground source={BG} style={styles.bg} resizeMode="cover">
      {/* 可选：加一层轻微蒙版，保证文字可读 */}
      <View style={styles.scrim} />

      <View style={styles.container}>
        <Text style={styles.title}>PicHunt</Text>

        <View style={styles.actions}>
          <Pressable style={styles.btn} onPress={() => router.push('/(tabs)/map')}>
            <Text style={styles.btnText}>地图</Text>
          </Pressable>
          <Pressable style={styles.btn} onPress={() => router.push('/(tabs)/camera')}>
            <Text style={styles.btnText}>拍照</Text>
          </Pressable>
          <Link href="/modal" asChild>
            <Pressable style={styles.btnSecondary}>
              <Text style={styles.btnText}>说明</Text>
            </Pressable>
          </Link>
        </View>
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  bg: { flex: 1 },
  scrim: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.06)', // 轻微暗化，按需调整或删除
  },
  container: { flex: 1, padding: 16, paddingTop: 24, gap: 16 },
  title: { fontSize: 28, fontWeight: '700', color: '#111' },
  actions: { flexDirection: 'row', gap: 12 },
  btn: { backgroundColor: '#111827', paddingVertical: 10, paddingHorizontal: 16, borderRadius: 12 },
  btnSecondary: { backgroundColor: '#374151', paddingVertical: 10, paddingHorizontal: 16, borderRadius: 12 },
  btnText: { color: 'white', fontSize: 16, fontWeight: '600' },
});
