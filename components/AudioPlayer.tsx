import { useEffect, useRef, useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { Audio } from 'expo-av';

import { AppText } from '@/components/ui/AppText';
import { Colors, Radius } from '@/constants/app-theme';

interface AudioPlayerProps {
  uri: string;
}

/**
 * Voice confession player — pitch-down / distortion integrates at upload time.
 * TODO: Replace uri with pre-processed masked audio from Supabase Edge Function.
 */
export function AudioPlayer({ uri }: AudioPlayerProps) {
  const soundRef = useRef<Audio.Sound | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);

  const waveformHeights = [0.35, 0.65, 0.45, 0.8, 0.5, 0.7, 0.55, 0.75, 0.4, 0.6, 0.5, 0.7];

  useEffect(() => {
    return () => {
      soundRef.current?.unloadAsync();
    };
  }, []);

  const togglePlayback = async () => {
    try {
      if (isPlaying && soundRef.current) {
        await soundRef.current.pauseAsync();
        setIsPlaying(false);
        return;
      }

      if (!soundRef.current) {
        const { sound } = await Audio.Sound.createAsync(
          { uri },
          { shouldPlay: true },
          (status) => {
            if (status.isLoaded && status.durationMillis) {
              setProgress(status.positionMillis / status.durationMillis);
            }
            if (status.isLoaded && status.didJustFinish) {
              setIsPlaying(false);
              setProgress(0);
            }
          },
        );
        soundRef.current = sound;
        setIsPlaying(true);
      } else {
        await soundRef.current.playAsync();
        setIsPlaying(true);
      }
    } catch (err) {
      console.error('[AudioPlayer]', err);
    }
  };

  return (
    <View style={styles.container}>
      <AppText variant="caption" muted>
        Voice confession
      </AppText>

      <View style={styles.waveform}>
        {waveformHeights.map((h, i) => {
          const barProgress = i / waveformHeights.length;
          const isPast = barProgress <= progress;
          return (
            <View
              key={i}
              style={[
                styles.bar,
                {
                  height: Math.max(4, h * 40),
                  backgroundColor: isPast ? Colors.text : Colors.border,
                },
              ]}
            />
          );
        })}
      </View>

      <Pressable style={styles.playButton} onPress={togglePlayback}>
        <AppText variant="label" color={Colors.black}>
          {isPlaying ? 'Pause' : 'Play'}
        </AppText>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: Radius.md,
    padding: 14,
    gap: 12,
    backgroundColor: Colors.surfaceElevated,
  },
  waveform: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 40,
    gap: 3,
  },
  bar: {
    flex: 1,
    borderRadius: Radius.full,
    minHeight: 4,
  },
  playButton: {
    backgroundColor: Colors.text,
    borderRadius: Radius.md,
    paddingVertical: 10,
    alignItems: 'center',
  },
});
