import { Pressable, StyleSheet, Text, View } from 'react-native';

const COLORS = { panel: '#252821', cream: '#F1F0E8', muted: '#A7AA9F', lime: '#C8F169' };

export default function MiniPlayer({ track, playing, onToggle, onOpen }) {
  if (!track) return null;

  return (
    <View style={styles.shell}>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={`Abrir reprodução de ${track.title}`}
        onPress={onOpen}
        style={({ pressed }) => [styles.info, pressed && styles.pressed]}
      >
        <View style={styles.cover}>
          <Text style={styles.coverNote}>♪</Text>
        </View>
        <View style={styles.texts}>
          <Text numberOfLines={1} style={styles.title}>{track.title}</Text>
          <Text style={styles.subtitle}>NA SUA BIBLIOTECA</Text>
        </View>
      </Pressable>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={playing ? 'Pausar música' : 'Continuar música'}
        onPress={onToggle}
        style={({ pressed }) => [styles.playButton, pressed && styles.pressed]}
      >
        <Text style={styles.playGlyph}>{playing ? 'Ⅱ' : '▶'}</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  shell: {
    minHeight: 72,
    padding: 10,
    borderRadius: 20,
    backgroundColor: COLORS.panel,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#34372F',
  },
  info: { flex: 1, flexDirection: 'row', alignItems: 'center' },
  pressed: { opacity: 0.72 },
  cover: { width: 48, height: 48, borderRadius: 13, backgroundColor: COLORS.lime, alignItems: 'center', justifyContent: 'center' },
  coverNote: { color: '#171A12', fontSize: 25, fontWeight: '700' },
  texts: { flex: 1, marginLeft: 12, marginRight: 8 },
  title: { color: COLORS.cream, fontWeight: '600', fontSize: 14 },
  subtitle: { color: COLORS.muted, fontSize: 9, letterSpacing: 1.2, marginTop: 5 },
  playButton: { width: 44, height: 44, borderRadius: 22, alignItems: 'center', justifyContent: 'center' },
  playGlyph: { color: COLORS.cream, fontSize: 21, fontWeight: '700' },
});
