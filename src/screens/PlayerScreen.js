import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import ProgressBar from '../components/ProgressBar';

const COLORS = { background: '#12140F', cream: '#F1F0E8', muted: '#92968A', lime: '#C8F169', line: '#2A2D26' };

export default function PlayerScreen({
  track,
  playing,
  loading,
  currentTime,
  duration,
  notice,
  onBack,
  onToggle,
  onNext,
  onPrevious,
  onSeek,
}) {
  if (!track) return null;

  return (
    <View style={styles.screen}>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.topBar}>
          <Pressable accessibilityRole="button" accessibilityLabel="Voltar para a biblioteca" onPress={onBack} style={styles.backButton}>
            <Text style={styles.backGlyph}>‹</Text>
          </Pressable>
          <View style={styles.nowPlayingLabel}>
            <Text style={styles.kicker}>TOCANDO AGORA</Text>
            <Text style={styles.subKicker}>BIBLIOTECA LOCAL</Text>
          </View>
          <View style={styles.topRightSpacer} />
        </View>

        <View style={styles.coverStage}>
          <View style={styles.coverOuter}>
            <View style={styles.coverCircleOne} />
            <View style={styles.coverCircleTwo} />
            <View style={styles.coverLineOne} />
            <View style={styles.coverLineTwo} />
            <View style={styles.coverLabel}><Text style={styles.coverLabelText}>ONDA · 001</Text></View>
            <Text style={styles.coverNote}>♪</Text>
          </View>
        </View>

        <View style={styles.trackInfo}>
          <View style={styles.trackText}>
            <Text numberOfLines={2} style={styles.title}>{track.title}</Text>
            <Text numberOfLines={1} style={styles.fileName}>{track.fileName || 'Arquivo de áudio local'}</Text>
          </View>
          <View style={styles.localIcon}><Text style={styles.localIconText}>⌂</Text></View>
        </View>

        <ProgressBar currentTime={currentTime} duration={duration} onSeek={onSeek} />

        {notice ? <Text style={styles.notice}>{notice}</Text> : null}
        {loading ? <Text style={styles.loadingText}>Preparando áudio…</Text> : null}

        <View style={styles.controls}>
          <Pressable accessibilityRole="button" accessibilityLabel="Voltar ou reiniciar faixa" onPress={onPrevious} style={styles.sideControl}>
            <Text style={styles.sideGlyph}>|◀</Text>
          </Pressable>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={playing ? 'Pausar música' : 'Reproduzir música'}
            onPress={onToggle}
            style={({ pressed }) => [styles.mainControl, pressed && styles.pressed]}
          >
            <Text style={styles.mainGlyph}>{playing ? 'Ⅱ' : '▶'}</Text>
          </Pressable>
          <Pressable accessibilityRole="button" accessibilityLabel="Próxima música" onPress={onNext} style={styles.sideControl}>
            <Text style={styles.sideGlyph}>▶|</Text>
          </Pressable>
        </View>

        <View style={styles.bottomNote}>
          <View style={styles.noteRule} />
          <Text style={styles.noteText}>SEU ÁUDIO FICA NO SEU APARELHO</Text>
          <View style={styles.noteRule} />
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: COLORS.background },
  content: { paddingTop: 52, paddingHorizontal: 24, paddingBottom: 28, flexGrow: 1 },
  topBar: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  backButton: { width: 42, height: 42, borderRadius: 15, backgroundColor: '#20231D', alignItems: 'center', justifyContent: 'center' },
  backGlyph: { color: COLORS.cream, fontSize: 34, lineHeight: 36, marginTop: -5 },
  nowPlayingLabel: { alignItems: 'center' },
  kicker: { color: COLORS.cream, fontSize: 10, fontWeight: '700', letterSpacing: 1.5 },
  subKicker: { color: COLORS.muted, fontSize: 8, letterSpacing: 1.4, marginTop: 5 },
  topRightSpacer: { width: 42 },
  coverStage: { marginTop: 31, alignItems: 'center' },
  coverOuter: { width: '100%', maxWidth: 340, aspectRatio: 1, borderRadius: 34, overflow: 'hidden', backgroundColor: '#D1EE8B', alignItems: 'center', justifyContent: 'center' },
  coverCircleOne: { position: 'absolute', width: '83%', height: '83%', borderRadius: 999, borderWidth: 1, borderColor: 'rgba(19, 28, 13, 0.2)', left: '-12%', top: '-18%' },
  coverCircleTwo: { position: 'absolute', width: '66%', height: '66%', borderRadius: 999, borderWidth: 1, borderColor: 'rgba(19, 28, 13, 0.22)', right: '-8%', bottom: '-16%' },
  coverLineOne: { position: 'absolute', height: '135%', width: 1, backgroundColor: 'rgba(19, 28, 13, 0.16)', transform: [{ rotate: '34deg' }] },
  coverLineTwo: { position: 'absolute', height: '135%', width: 1, backgroundColor: 'rgba(19, 28, 13, 0.16)', transform: [{ rotate: '-34deg' }] },
  coverLabel: { position: 'absolute', top: 22, left: 23, paddingHorizontal: 9, paddingVertical: 6, borderRadius: 10, backgroundColor: 'rgba(18, 20, 15, 0.1)' },
  coverLabelText: { color: '#28301B', fontSize: 8, fontWeight: '800', letterSpacing: 1.2 },
  coverNote: { color: '#192013', fontSize: 103, fontWeight: '500', marginTop: -16 },
  trackInfo: { marginTop: 28, marginBottom: 18, flexDirection: 'row', alignItems: 'center' },
  trackText: { flex: 1, marginRight: 12 },
  title: { color: COLORS.cream, fontSize: 23, lineHeight: 28, fontWeight: '700', letterSpacing: -0.4 },
  fileName: { color: COLORS.muted, fontSize: 12, marginTop: 6 },
  localIcon: { width: 38, height: 38, borderRadius: 13, backgroundColor: '#20231D', alignItems: 'center', justifyContent: 'center' },
  localIconText: { color: COLORS.lime, fontSize: 20 },
  notice: { marginTop: 9, color: '#FFD8B3', fontSize: 12, lineHeight: 18 },
  loadingText: { color: COLORS.muted, fontSize: 12, textAlign: 'center', marginTop: 8 },
  controls: { marginTop: 23, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-around' },
  sideControl: { width: 58, height: 58, alignItems: 'center', justifyContent: 'center' },
  sideGlyph: { color: COLORS.cream, fontSize: 23, fontWeight: '600' },
  mainControl: { width: 76, height: 76, borderRadius: 27, backgroundColor: COLORS.lime, alignItems: 'center', justifyContent: 'center' },
  pressed: { opacity: 0.76, transform: [{ scale: 0.97 }] },
  mainGlyph: { color: '#171A12', fontSize: 27, fontWeight: '800', marginLeft: 2 },
  bottomNote: { marginTop: 34, flexDirection: 'row', alignItems: 'center', justifyContent: 'center' },
  noteRule: { height: 1, flex: 1, backgroundColor: COLORS.line },
  noteText: { color: COLORS.muted, fontSize: 8, letterSpacing: 1, marginHorizontal: 10 },
});
