type Locale = (typeof Locale)[keyof typeof Locale];

const Locale = { Arabic: 'ar-EG', English: 'en-US', Spanish: 'es-ES', Filipino: 'fil-PH', Japanese: 'ja-JP' } as const;

export default Locale;
