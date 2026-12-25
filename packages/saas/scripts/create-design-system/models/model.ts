export type Model = (typeof Model)[keyof typeof Model];

export const Model = { Luna: 'luna', Qwen4: 'qwen4', Sol: 'sol', Terra: 'terra' } as const;
