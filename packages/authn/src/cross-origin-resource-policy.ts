export type CrossOriginResourcePolicy =
	| "cross-origin"
	| "same-origin"
	| "same-site";

export const CROSS_ORIGIN_POLICY: CrossOriginResourcePolicy = "cross-origin";
export const SAME_ORIGIN_POLICY: CrossOriginResourcePolicy = "same-origin";
export const SAME_SITE_POLICY: CrossOriginResourcePolicy = "same-site";
