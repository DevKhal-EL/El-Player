import AsyncStorage from '@react-native-async-storage/async-storage';
import { Directory, File, Paths } from 'expo-file-system';

const LIBRARY_KEY = '@onda/music-library/v1';
const AUDIO_DIRECTORY = new Directory(Paths.document, 'onda-audios');

const SUPPORTED_EXTENSIONS = new Set([
  'mp3',
  'm4a',
  'aac',
  'wav',
  'ogg',
  'oga',
  'opus',
  'flac',
  'aif',
  'aiff',
  'm4b',
]);

function createId() {
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
}

function extensionOf(fileName = '') {
  const match = fileName.match(/\.([^.]+)$/);
  return match ? match[1].toLowerCase() : '';
}

function safeFileName(fileName = 'audio') {
  return fileName
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-zA-Z0-9._-]/g, '_')
    .slice(-100);
}

export async function loadLibrary() {
  const stored = await AsyncStorage.getItem(LIBRARY_KEY);
  if (!stored) return [];

  const parsed = JSON.parse(stored);
  if (!Array.isArray(parsed)) return [];

  const available = parsed.filter((track) => {
    if (!track || typeof track.uri !== 'string' || typeof track.id !== 'string') {
      return false;
    }

    try {
      return new File(track.uri).exists;
    } catch {
      return false;
    }
  });

  if (available.length !== parsed.length) {
    await saveLibrary(available);
  }

  return available;
}

export async function saveLibrary(tracks) {
  await AsyncStorage.setItem(LIBRARY_KEY, JSON.stringify(tracks));
}

export async function removeImportedTracks(tracks) {
  for (const track of tracks) {
    try {
      const file = new File(track.uri);
      if (file.exists) file.delete();
    } catch {
      // A limpeza é best-effort; a falha não deve encobrir o erro de persistência.
    }
  }
}

export async function importAudioAssets(assets) {
  await AUDIO_DIRECTORY.create({ idempotent: true, intermediates: true });

  const imported = [];
  const rejected = [];

  for (const asset of assets) {
    const originalName = asset.name || 'audio';
    const extension = extensionOf(originalName);
    const mimeType = (asset.mimeType || '').toLowerCase();
    const isRecognizedAudio = SUPPORTED_EXTENSIONS.has(extension);
    const isAudioMime = mimeType.startsWith('audio/');

    if (!isRecognizedAudio && !isAudioMime) {
      rejected.push(originalName);
      continue;
    }

    const id = createId();
    const persistedName = `${id}-${safeFileName(originalName)}`;
    const source = new File(asset.uri);
    const destination = new File(AUDIO_DIRECTORY, persistedName);

    try {
      if (!source.exists) {
        throw new Error('O arquivo escolhido não está mais disponível.');
      }

      await source.copy(destination);
      if (!destination.exists) {
        throw new Error('Não foi possível salvar uma cópia permanente do arquivo.');
      }

      const title = originalName.replace(/\.[^.]+$/, '') || originalName;
      const size = asset.size || source.size || null;
      imported.push({
        id,
        title,
        fileName: originalName,
        uri: destination.uri,
        mimeType: asset.mimeType || null,
        size,
        importedAt: new Date().toISOString(),
      });

      if (source.uri.startsWith(Paths.cache.uri)) {
        try {
          source.delete();
        } catch {
          // O Expo ou o sistema pode remover a cópia temporária depois.
        }
      }
    } catch {
      try {
        if (destination.exists) destination.delete();
      } catch {
        // A cópia parcial é temporária e não deve interromper as outras faixas.
      }
      rejected.push(originalName);
    }
  }

  return { imported, rejected };
}

export function getAudioFile(uri) {
  return new File(uri);
}
