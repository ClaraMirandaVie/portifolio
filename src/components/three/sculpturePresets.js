
export const sculpturePresets = {
  // 01 — Dark Chrome
  darkChrome: {
    material: {
      color: '#E8D5F5',
      metalness: 1,
      roughness: 0.15,
      iridescence: 1,
      iridescenceIOR: 1.5,
      iridescenceThicknessRange: [100, 400],
      clearcoat: 1,
      clearcoatRoughness: 0.1,
      envMapIntensity: 1.5,
    },

    lighting: {
      ambientIntensity: 0.5,
      environmentColor: null,

      white: {
        color: '#FFFFFF',
        intensity: 4,
        scale: [10, 10, 1],
      },

      pink: {
        color: '#F7A9D5',
        intensity: 3,
        scale: [4, 6, 1],
      },

      blue: {
        color: '#555BFF',
        intensity: 3,
        scale: [4, 6, 1],
      },

      lavender: {
        color: '#C4B5FD',
        intensity: 2,
        scale: [6, 4, 1],
      },

      front: null,
    },
  },

  // 02 — Pearlescent
  pearlescent: {
    material: {
      color: '#F2EAF8',
      metalness: 0.85,
      roughness: 0.22,
      iridescence: 1,
      iridescenceIOR: 1.5,
      iridescenceThicknessRange: [150, 450],
      clearcoat: 1,
      clearcoatRoughness: 0.12,
      envMapIntensity: 1.2,
    },

    lighting: {
      ambientIntensity: 0.8,
      environmentColor: '#B8B5C9',

      white: {
        color: '#FFFFFF',
        intensity: 2.5,
        scale: [12, 12, 1],
      },

      pink: {
        color: '#F7A9D5',
        intensity: 2,
        scale: [6, 8, 1],
      },

      blue: {
        color: '#8185FF',
        intensity: 1.8,
        scale: [6, 8, 1],
      },

      lavender: {
        color: '#C4B5FD',
        intensity: 1.5,
        scale: [8, 6, 1],
      },

      front: {
        color: '#FFFFFF',
        intensity: 1,
        scale: [8, 8, 1],
      },
    },
  },

  // 03 — Liquid Silver
  liquidSilver: {
    material: {
      color: '#D8D0E8',
      metalness: 0.95,
      roughness: 0.17,
      iridescence: 1,
      iridescenceIOR: 1.6,
      iridescenceThicknessRange: [120, 420],
      clearcoat: 1,
      clearcoatRoughness: 0.08,
      envMapIntensity: 1.35,
    },

    lighting: {
      ambientIntensity: 0.6,
      environmentColor: '#555365',

      white: {
        color: '#FFFFFF',
        intensity: 2.8,
        scale: [10, 10, 1],
      },

      pink: {
        color: '#F58AC8',
        intensity: 3,
        scale: [5, 7, 1],
      },

      blue: {
        color: '#555BFF',
        intensity: 2.8,
        scale: [5, 7, 1],
      },

      lavender: {
        color: '#B39DFF',
        intensity: 2,
        scale: [7, 5, 1],
      },

      front: {
        color: '#FFFFFF',
        intensity: 0.6,
        scale: [6, 6, 1],
      },
    },
  },
};
