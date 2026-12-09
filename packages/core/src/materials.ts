/** Serializable names of the built-in finishes, safe to use without a DOM. */
export const materialIds = ['flat', 'fluffy', 'glass'] as const;

export type MaterialId = (typeof materialIds)[number];
