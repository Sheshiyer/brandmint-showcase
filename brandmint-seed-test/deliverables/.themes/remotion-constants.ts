// Brandmint auto-generated Remotion constants
// Brand: Brandmint

export const COLORS = {
  primary: '#050505',
  secondary: '#0A0A0A',
  accent: '#00CC33',
  support: '#666666',
  signal: '#00E64D',
  bg: '#0a0a0a',
  text: '#ffffff',
  textMuted: 'rgba(255, 255, 255, 0.7)',
};

export const FONTS = {
  header: '"Clash Display", system-ui, sans-serif',
  body: '"General Sans", system-ui, sans-serif',
};

export const VIDEO = {
  fps: 30,
  width: 1920,
  height: 1080,
};

export const BRAND = {
  name: 'Brandmint',
  tagline: 'Brand Identity Orchestration System',
};

export type SceneDef = { id: string; seconds: number };

export const sceneToFrames = (seconds: number) => seconds * VIDEO.fps;

export const buildFrameMap = (scenes: SceneDef[]) =>
  scenes.reduce(
    (acc, scene) => {
      const duration = sceneToFrames(scene.seconds);
      const start = acc.total;
      acc.total += duration;
      acc.map[scene.id] = { start, duration };
      return acc;
    },
    { total: 0, map: {} as Record<string, { start: number; duration: number }> },
  );
