import Slider from '@react-native-community/slider';
import { StyleSheet, Text, View } from 'react-native';
import { formatTime } from '../utils/formatTime';

const COLORS = { muted: '#92968A', lime: '#C8F169', track: '#3A3D35' };

export default function ProgressBar({ currentTime = 0, duration = 0, onSeek }) {
  const safeDuration = Number.isFinite(duration) && duration > 0 ? duration : 0;
  const safeCurrentTime = Number.isFinite(currentTime) && currentTime >= 0 ? currentTime : 0;

  return (
    <View style={styles.container}>
      <Slider
        accessibilityLabel="Progresso da música"
        minimumValue={0}
        maximumValue={safeDuration || 1}
        value={safeDuration ? Math.min(safeCurrentTime, safeDuration) : 0}
        disabled={!safeDuration}
        onSlidingComplete={(value) => {
          if (safeDuration) onSeek(value);
        }}
        minimumTrackTintColor={COLORS.lime}
        maximumTrackTintColor={COLORS.track}
        thumbTintColor={COLORS.lime}
        style={styles.slider}
      />
      <View style={styles.times}>
        <Text style={styles.time}>{formatTime(safeCurrentTime)}</Text>
        <Text style={styles.time}>{formatTime(safeDuration)}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { width: '100%' },
  slider: { width: '100%', height: 34, marginHorizontal: 0 },
  times: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 2 },
  time: { color: COLORS.muted, fontSize: 12, fontVariant: ['tabular-nums'] },
});
