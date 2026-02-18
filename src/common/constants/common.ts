export const CANVAS_OBJECT_TYPES = ['text', 'image', 'shape', 'path'] as const;

export type CanvasObjectType = (typeof CANVAS_OBJECT_TYPES)[number];

export const REGEX_GENERATED_UID = /^[A-Za-z0-9_-]{10}$/;
