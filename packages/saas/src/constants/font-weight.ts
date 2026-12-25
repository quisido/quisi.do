export type FontWeight = (typeof FontWeight)[keyof typeof FontWeight];

export const FontWeight = { Bold: 700, Normal: 400 } as const;
