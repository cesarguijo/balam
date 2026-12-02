// Turns the design tokens (tokens/) into CSS variables (public/css/tokens.css).
export default {
  source: ['tokens/**/*.tokens.json'],

  hooks: {
    transforms: {
      // Dimensions and durations arrive as { value: 24, unit: 'px' };
      // writes them as 24px (or 80ms).
      'value/with-unit': {
        type: 'value',
        transitive: true,
        filter: (token) => ['dimension', 'duration'].includes(token.$type),
        transform: (token) => {
          const value = token.$value;
          return typeof value === 'object'
            ? `${value.value}${value.unit}`
            : value;
        },
      },

      // A color with transparency arrives as { components: '#1a7088', alpha: 0.35 };
      // writes it as rgba(26, 112, 136, 0.35). Waits until the reference
      // ('{maya.500}') is resolved to a hex color.
      'color/alpha': {
        type: 'value',
        transitive: true,
        filter: (token) =>
          token.$type === 'color' && typeof token.$value === 'object',
        transform: (token) => {
          const { components, alpha } = token.$value;
          if (components.startsWith('{')) return undefined;
          const [r, g, b] = [1, 3, 5].map((i) =>
            parseInt(components.slice(i, i + 2), 16),
          );
          return `rgba(${r}, ${g}, ${b}, ${alpha})`;
        },
      },

      // Figma has no font-weight variable: weights are exported as
      // dimensions (700px), which is invalid CSS. Writes the bare number.
      'font-weight/number': {
        type: 'value',
        filter: (token) => token.path[0] === 'font' && token.path[1] === 'weight',
        transform: (token) => {
          const value = token.$value;
          return typeof value === 'object' ? value.value : value;
        },
      },
    },
  },

  platforms: {
    css: {
      // Explicit list instead of transformGroup: 'css', which would turn px into rem.
      // font-weight/number goes before value/with-unit so the weight never gets a unit.
      // color/alpha goes before color/css so color/css gets a string, not an object.
      transforms: [
        'attribute/cti',
        'name/kebab',
        'color/alpha',
        'color/css',
        'font-weight/number',
        'value/with-unit',
      ],
      buildPath: 'public/css/',
      files: [
        {
          destination: 'tokens.css',
          format: 'css/variables',
          options: { outputReferences: true },
        },
      ],
    },
  },
};
