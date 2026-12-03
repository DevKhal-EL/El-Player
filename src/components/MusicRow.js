import { Pressable, StyleSheet, Text, View } from 'react-native';

const COLORS = {
  card: '#1B1D19',
  line: '#2A2D26',
  muted: '#92968A',
  cream: '#F1F0E8',
  lime: '#C8F169',
};

export default function MusicRow({ track, active, playing, onPress }) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`Reproduzir ${track.title}`}
      onPress={onPress}
      style={({ pressed }) => [styles.row, pressed && styles.pressed, active && styles.activeRow]}
    >
      <View style={[styles.art, active && styles.activeArt]}>
        <Text style={styles.note}>{active && playing ? '♫' : '♪'}</Text>
      </View>
      <View style={styles.details}>
        <Text numberOfLines={1} style={[styles.title, active && styles.activeTitle]}>
          {track.title}
        </Text>
        <Text numberOfLines={1} style={styles.subtitle}>
          {track.fileName || 'Arquivo local'}
        </Text>
      </View>
      <View style={styles.trailing}>
        {active ? <View style={styles.activeDot} /> : <Text style={styles.more}>•••</Text>}
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: {
    minHeight: 76,
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.line,
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 15,
  },
  pressed: { opacity: 0.72 },
  activeRow: { backgroundColor: COLORS.card },
  art: {
    width: 48,
    height: 48,
    borderRadius: 12,
    backgroundColor: '#30352A',
    alignItems: 'center',
    justifyContent: 'center',
  },
  activeArt: { backgroundColor: COLORS.lime },
  note: { color: '#151710', fontSize: 23, fontWeight: '700' },
  details: { flex: 1, marginLeft: 13, marginRight: 10 },
  title: { color: COLORS.cream, fontSize: 15, fontWeight: '600' },
  activeTitle: { color: COLORS.lime },
  subtitle: { color: COLORS.muted, fontSize: 12, marginTop: 5 },
  trailing: { width: 28, alignItems: 'center', justifyContent: 'center' },
  activeDot: { width: 7, height: 7, borderRadius: 4, backgroundColor: COLORS.lime },
  more: { color: COLORS.muted, fontSize: 14, letterSpacing: 1 },
});
