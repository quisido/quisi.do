export type Gender = (typeof Gender)[keyof typeof Gender];

export const Gender = { Female: 2, Male: 1, NonBinary: 3, Unknown: 0 } as const;
