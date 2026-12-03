import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import MiniPlayer from '../components/MiniPlayer';
import MusicRow from '../components/MusicRow';

const COLORS = {
  background: '#12140F',
  surface: '#1B1D19',
  line: '#2A2D26',
  muted: '#92968A',
  cream: '#F1F0E8',
  lime: '#C8F169',
  orange: '#F1A66A',
};

export default function LibraryScreen({
  tracks,
  loading,
  importing,
  currentTrack,
  isPlaying,
  notice,
  onImport,
  onPlayTrack,
  onOpenPlayer,
  onTogglePlayback,
}) {
  return (
    <View style={styles.screen}>
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <View style={styles.topBar}>
          <View style={styles.brandLockup}>
            <View style={styles.brandMark}><Text style={styles.brandGlyph}>≈</Text></View>
            <Text style={styles.brandName}>ONDA</Text>
          </View>
          <View style={styles.localBadge}><View style={styles.localDot} /><Text style={styles.localText}>SÓ NO SEU APARELHO</Text></View>
        </View>

        <View style={styles.hero}>
          <Text style={styles.eyebrow}>SEU SOM, DO SEU JEITO</Text>
          <Text style={styles.headline}>A sua música,{'\n'}sem distrações.</Text>
          <Text style={styles.intro}>Uma biblioteca simples para tocar os arquivos que já estão com você.</Text>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Adicionar músicas do aparelho"
            onPress={onImport}
            disabled={importing || loading}
            style={({ pressed }) => [styles.addButton, pressed && styles.pressed, (importing || loading) && styles.disabled]}
          >
            <Text style={styles.addSymbol}>{importing ? '…' : '+'}</Text>
            <Text style={styles.addLabel}>{loading ? 'ABRINDO BIBLIOTECA…' : importing ? 'IMPORTANDO…' : 'ADICIONAR MÚSICAS'}</Text>
          </Pressable>
          <Text style={styles.formatHint}>MP3 e outros formatos de áudio compatíveis</Text>
        </View>

        <View style={styles.libraryHeader}>
          <View>
            <Text style={styles.sectionLabel}>A COLEÇÃO</Text>
            <Text style={styles.sectionTitle}>Biblioteca</Text>
          </View>
          <View style={styles.countPill}><Text style={styles.countText}>{tracks.length} {tracks.length === 1 ? 'faixa' : 'faixas'}</Text></View>
        </View>

        {notice ? (
          <View style={styles.noticeBox}>
            <Text style={styles.noticeText}>{notice}</Text>
          </View>
        ) : null}

        {loading ? (
          <View style={styles.emptyState}>
            <Text style={styles.loadingText}>Abrindo sua biblioteca…</Text>
          </View>
        ) : tracks.length === 0 ? (
          <View style={styles.emptyState}>
            <View style={styles.emptyArt}><Text style={styles.emptyGlyph}>♪</Text></View>
            <Text style={styles.emptyTitle}>Ainda está silencioso por aqui</Text>
            <Text style={styles.emptyCopy}>Toque em “Adicionar músicas” e escolha arquivos de áudio no seu Android.</Text>
          </View>
        ) : (
          <View style={styles.trackList}>
            {tracks.map((track) => (
              <MusicRow
                key={track.id}
                track={track}
                active={currentTrack?.id === track.id}
                playing={currentTrack?.id === track.id && isPlaying}
                onPress={() => onPlayTrack(track)}
              />
            ))}
          </View>
        )}
        <View style={styles.footerSpace} />
      </ScrollView>

      {currentTrack ? (
        <View style={styles.miniPlayerWrap}>
          <MiniPlayer
            track={currentTrack}
            playing={isPlaying}
            onToggle={onTogglePlayback}
            onOpen={onOpenPlayer}
          />
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: COLORS.background },
  scrollContent: { paddingHorizontal: 22, paddingTop: 56, paddingBottom: 12 },
  topBar: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  brandLockup: { flexDirection: 'row', alignItems: 'center' },
  brandMark: { width: 31, height: 31, borderRadius: 10, backgroundColor: COLORS.lime, alignItems: 'center', justifyContent: 'center' },
  brandGlyph: { color: COLORS.background, fontSize: 22, fontWeight: '800', marginTop: -3 },
  brandName: { marginLeft: 9, color: COLORS.cream, fontWeight: '800', letterSpacing: 2.6, fontSize: 14 },
  localBadge: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#1D201A', paddingHorizontal: 10, paddingVertical: 7, borderRadius: 20 },
  localDot: { width: 6, height: 6, borderRadius: 3, backgroundColor: COLORS.lime, marginRight: 6 },
  localText: { color: COLORS.muted, fontSize: 8, letterSpacing: 0.8, fontWeight: '700' },
  hero: { marginTop: 43, paddingBottom: 38, borderBottomWidth: 1, borderBottomColor: COLORS.line },
  eyebrow: { color: COLORS.lime, fontSize: 10, fontWeight: '700', letterSpacing: 2.1 },
  headline: { marginTop: 12, color: COLORS.cream, fontSize: 38, lineHeight: 42, fontWeight: '700', letterSpacing: -1.2 },
  intro: { marginTop: 12, color: COLORS.muted, fontSize: 14, lineHeight: 21, maxWidth: 305 },
  addButton: { marginTop: 23, minHeight: 54, backgroundColor: COLORS.lime, borderRadius: 17, flexDirection: 'row', justifyContent: 'center', alignItems: 'center' },
  pressed: { opacity: 0.75 },
  disabled: { opacity: 0.6 },
  addSymbol: { color: '#171A12', fontSize: 24, fontWeight: '500', marginRight: 10, marginTop: -2 },
  addLabel: { color: '#171A12', fontSize: 11, letterSpacing: 1.2, fontWeight: '800' },
  formatHint: { marginTop: 10, textAlign: 'center', color: COLORS.muted, fontSize: 11 },
  libraryHeader: { marginTop: 29, marginBottom: 14, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-end' },
  sectionLabel: { color: COLORS.orange, fontSize: 9, fontWeight: '700', letterSpacing: 1.8 },
  sectionTitle: { marginTop: 5, color: COLORS.cream, fontSize: 25, fontWeight: '700', letterSpacing: -0.5 },
  countPill: { paddingHorizontal: 11, paddingVertical: 7, borderRadius: 20, backgroundColor: '#20231D', marginBottom: 2 },
  countText: { color: COLORS.muted, fontSize: 11 },
  noticeBox: { backgroundColor: '#342B20', borderColor: '#5A4530', borderWidth: 1, borderRadius: 13, padding: 12, marginBottom: 14 },
  noticeText: { color: '#FFD8B3', fontSize: 12, lineHeight: 18 },
  trackList: { backgroundColor: 'transparent' },
  emptyState: { minHeight: 220, borderRadius: 22, paddingHorizontal: 24, paddingVertical: 28, backgroundColor: COLORS.surface, alignItems: 'center', justifyContent: 'center' },
  emptyArt: { width: 58, height: 58, borderRadius: 19, backgroundColor: '#2B3022', alignItems: 'center', justifyContent: 'center', marginBottom: 16 },
  emptyGlyph: { color: COLORS.lime, fontSize: 30 },
  emptyTitle: { color: COLORS.cream, fontSize: 15, fontWeight: '700', textAlign: 'center' },
  emptyCopy: { color: COLORS.muted, fontSize: 12, lineHeight: 18, textAlign: 'center', marginTop: 8, maxWidth: 265 },
  loadingText: { color: COLORS.muted, fontSize: 13 },
  miniPlayerWrap: { paddingHorizontal: 16, paddingTop: 9, paddingBottom: 25, backgroundColor: COLORS.background },
  footerSpace: { height: 14 },
});
