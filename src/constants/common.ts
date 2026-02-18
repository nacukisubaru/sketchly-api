export const CANVAS_OBJECT_TYPES = ['text', 'image', 'shape', 'path'] as const;

export type CanvasObjectType = (typeof CANVAS_OBJECT_TYPES)[number];
