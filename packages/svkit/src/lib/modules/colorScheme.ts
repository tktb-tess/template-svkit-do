type ColorScheme = 'light dark' | 'light' | 'dark';

const ColorScheme = {
  test: (o: unknown) => o === 'light dark' || o === 'light' || o === 'dark',
};

export { ColorScheme };
