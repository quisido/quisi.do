export type OAuthProvider = (typeof OAuthProvider)[keyof typeof OAuthProvider];

export const OAuthProvider = { Patreon: 0 } as const;
