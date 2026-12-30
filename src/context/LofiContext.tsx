import React, { createContext, useContext, useEffect, useState } from 'react';
import { LOFI_TRACKS, lofiEngine, LofiTrackId, LofiTrackMeta } from '../utils/lofiEngine';

interface LofiContextValue {
  isPlaying: boolean;
  togglePlay: () => void;
  stop: () => void;
  trackId: LofiTrackId;
  currentTrack: LofiTrackMeta;
  setTrackId: (id: LofiTrackId) => void;
  volume: number;
  setVolume: (vol: number) => void;
  rainEnabled: boolean;
  setRainEnabled: (enabled: boolean) => void;
}

const LofiContext = createContext<LofiContextValue | undefined>(undefined);

export const LofiProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [trackId, setTrackIdState] = useState<LofiTrackId>('midnight-coffee');
  const [volume, setVolumeState] = useState(0.45);
  const [rainEnabled, setRainEnabledState] = useState(false);

  const currentTrack =
    LOFI_TRACKS.find((tr) => tr.id === trackId) ?? LOFI_TRACKS[0];

  const togglePlay = () => {
    if (isPlaying) {
      lofiEngine.stop();
      setIsPlaying(false);
    } else {
      lofiEngine.start(currentTrack, volume, rainEnabled);
      setIsPlaying(true);
    }
  };

  const stop = () => {
    lofiEngine.stop();
    setIsPlaying(false);
  };

  const setTrackId = (id: LofiTrackId) => {
    const next = LOFI_TRACKS.find((tr) => tr.id === id) ?? LOFI_TRACKS[0];
    setTrackIdState(id);
    setRainEnabledState(next.defaultRain);
    lofiEngine.setTrack(next);
    lofiEngine.setRain(next.defaultRain);
  };

  const setVolume = (vol: number) => {
    const clamped = Math.max(0, Math.min(1, vol));
    setVolumeState(clamped);
    lofiEngine.setVolume(clamped);
  };

  const setRainEnabled = (enabled: boolean) => {
    setRainEnabledState(enabled);
    lofiEngine.setRain(enabled);
  };

  useEffect(() => {
    return () => {
      lofiEngine.stop();
    };
  }, []);

  return (
    <LofiContext.Provider
      value={{
        isPlaying,
        togglePlay,
        stop,
        trackId,
        currentTrack,
        setTrackId,
        volume,
        setVolume,
        rainEnabled,
        setRainEnabled,
      }}
    >
      {children}
    </LofiContext.Provider>
  );
};

export function useLofi(): LofiContextValue {
  const ctx = useContext(LofiContext);
  if (!ctx) {
    throw new Error('useLofi must be used inside LofiProvider');
  }
  return ctx;
}
