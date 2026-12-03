import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { useAudioPlayer, useAudioPlayerStatus, setAudioModeAsync } from 'expo-audio';
import * as DocumentPicker from 'expo-document-picker';
import { StyleSheet, View } from 'react-native';
import LibraryScreen from './src/screens/LibraryScreen';
import PlayerScreen from './src/screens/PlayerScreen';
import { getAudioFile, importAudioAssets, loadLibrary, removeImportedTracks, saveLibrary } from './src/services/musicStorage';

export default function App() {
  const player = useAudioPlayer(null, { updateInterval: 500 });
  const playback = useAudioPlayerStatus(player);
  const [tracks, setTracks] = useState([]);
  const [currentTrackId, setCurrentTrackId] = useState(null);
  const [screen, setScreen] = useState('library');
  const [loadingLibrary, setLoadingLibrary] = useState(true);
  const [importing, setImporting] = useState(false);
  const [notice, setNotice] = useState('');
  const finishHandled = useRef(false);
  const tracksRef = useRef([]);
  const importLock = useRef(false);

  const currentTrack = useMemo(
    () => tracks.find((track) => track.id === currentTrackId) || null,
    [tracks, currentTrackId],
  );
  const currentIndex = currentTrack ? tracks.findIndex((track) => track.id === currentTrack.id) : -1;

  useEffect(() => {
    let mounted = true;

    loadLibrary()
      .then((savedTracks) => {
        if (mounted) {
          tracksRef.current = savedTracks;
          setTracks(savedTracks);
        }
      })
      .catch(() => {
        if (mounted) setNotice('Não foi possível abrir a biblioteca salva. Tente novamente ao reiniciar o app.');
      })
      .finally(() => {
        if (mounted) setLoadingLibrary(false);
      });

    setAudioModeAsync({ playsInSilentMode: true, interruptionMode: 'doNotMix' }).catch(() => {
      if (mounted) setNotice('Não foi possível configurar o áudio neste aparelho.');
    });

    return () => {
      mounted = false;
    };
  }, []);

  const playTrack = useCallback((track, openPlayer = true) => {
    if (!track) return;

    try {
      const file = getAudioFile(track.uri);
      if (!file.exists) {
        setNotice('Este arquivo não está mais disponível. Remova-o da biblioteca e importe-o novamente.');
        return;
      }

      setNotice('');
      setCurrentTrackId(track.id);
      player.replace({ uri: file.uri });
      player.play();
      if (openPlayer) setScreen('player');
    } catch {
      setNotice('Não foi possível carregar esta faixa. Verifique se o arquivo é um áudio compatível.');
    }
  }, [player]);

  const togglePlayback = useCallback(() => {
    if (!currentTrack) return;

    if (playback.playing) {
      player.pause();
      return;
    }

    try {
      const file = getAudioFile(currentTrack.uri);
      if (!file.exists) {
        setNotice('Este arquivo não está mais disponível. Importe-o novamente para reproduzir.');
        return;
      }

      setNotice('');
      if (playback.error) player.replace({ uri: file.uri });
      player.play();
    } catch {
      setNotice('Não foi possível iniciar a reprodução desta faixa.');
    }
  }, [currentTrack, playback.error, playback.playing, player]);

  const playNext = useCallback((automatic = false) => {
    const nextIndex = currentIndex + 1;
    if (nextIndex >= 0 && nextIndex < tracks.length) {
      playTrack(tracks[nextIndex], automatic ? screen === 'player' : true);
    }
  }, [currentIndex, playTrack, screen, tracks]);

  const playPrevious = useCallback(() => {
    if (!currentTrack) return;

    if (playback.currentTime > 3) {
      player.seekTo(0).catch(() => setNotice('Não foi possível voltar ao início da faixa.'));
      return;
    }

    if (currentIndex > 0) {
      playTrack(tracks[currentIndex - 1]);
    } else {
      player.seekTo(0).catch(() => setNotice('Não foi possível reiniciar a faixa.'));
    }
  }, [currentIndex, currentTrack, playTrack, playback.currentTime, player, tracks]);

  useEffect(() => {
    if (!playback.didJustFinish) {
      finishHandled.current = false;
      return;
    }

    if (!finishHandled.current) {
      finishHandled.current = true;
      playNext(true);
    }
  }, [playNext, playback.didJustFinish]);

  useEffect(() => {
    if (playback.error) {
      setNotice('O áudio não pôde ser reproduzido. O arquivo pode estar corrompido ou usar um formato não compatível.');
    }
  }, [playback.error]);

  const addMusic = useCallback(async () => {
    if (loadingLibrary || importLock.current) return;
    importLock.current = true;
    setImporting(true);
    setNotice('');

    try {
      const result = await DocumentPicker.getDocumentAsync({
        type: 'audio/*',
        multiple: true,
        copyToCacheDirectory: true,
      });

      if (result.canceled) return;

      const { imported, rejected } = await importAudioAssets(result.assets || []);
      if (imported.length > 0) {
        const updatedTracks = [...tracksRef.current, ...imported];
        try {
          await saveLibrary(updatedTracks);
          tracksRef.current = updatedTracks;
          setTracks(updatedTracks);
        } catch {
          await removeImportedTracks(imported);
          setNotice('Os arquivos foram copiados, mas não foi possível salvar a biblioteca. Liberei as cópias importadas; tente novamente.');
          return;
        }
      }

      if (imported.length > 0 && rejected.length > 0) {
        setNotice(`${imported.length} faixa(s) adicionada(s). ${rejected.length} arquivo(s) foram ignorados por formato incompatível ou falha ao copiar.`);
      } else if (imported.length > 0) {
        setNotice(`${imported.length} faixa(s) adicionada(s) à sua biblioteca.`);
      } else if (rejected.length > 0) {
        setNotice('Nenhum áudio compatível foi adicionado. Tente escolher arquivos MP3, M4A, AAC ou WAV.');
      }
    } catch {
      setNotice('Não foi possível importar os arquivos. Tente selecionar as músicas novamente.');
    } finally {
      setImporting(false);
      importLock.current = false;
    }
  }, [loadingLibrary]);

  const seekTo = useCallback((seconds) => {
    if (!Number.isFinite(seconds) || playback.duration <= 0) return;
    player.seekTo(Math.min(Math.max(seconds, 0), playback.duration)).catch(() => {
      setNotice('Não foi possível alterar a posição da música.');
    });
  }, [playback.duration, player]);

  return (
    <View style={styles.app}>
      <StatusBar style="light" />
      {screen === 'player' && currentTrack ? (
        <PlayerScreen
          track={currentTrack}
          playing={playback.playing}
          loading={!playback.isLoaded && !playback.error}
          currentTime={playback.currentTime}
          duration={playback.duration}
          notice={notice}
          onBack={() => setScreen('library')}
          onToggle={togglePlayback}
          onNext={() => playNext(false)}
          onPrevious={playPrevious}
          onSeek={seekTo}
        />
      ) : (
        <LibraryScreen
          tracks={tracks}
          loading={loadingLibrary}
          importing={importing}
          currentTrack={currentTrack}
          isPlaying={playback.playing}
          notice={notice}
          onImport={addMusic}
          onPlayTrack={playTrack}
          onOpenPlayer={() => setScreen('player')}
          onTogglePlayback={togglePlayback}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  app: { flex: 1, backgroundColor: '#12140F' },
});
