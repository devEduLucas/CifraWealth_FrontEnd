/** Shared vector geometry for the interface and exported reports. */
export const BRAND_MARK = {
  viewBox: '40 24 448 224',
  originX: 40,
  originY: 24,
  width: 448,
  height: 224,
  strokeWidth: 36,
  color: '#0050FF',
};

export const BRAND_MARK_SEGMENTS: { op: 'm' | 'l' | 'c'; c: number[] }[] = [
  { op: 'm', c: [187, 72] },
  { op: 'c', c: [150, 48, 105, 62, 85, 96] },
  { op: 'c', c: [64, 131, 78, 175, 107, 194] },
  { op: 'c', c: [140, 215, 174, 204, 198, 180] },
  { op: 'c', c: [220, 158, 235, 121, 253, 98] },
  { op: 'l', c: [282, 143] },
  { op: 'c', c: [314, 184, 354, 209, 397, 190] },
  { op: 'c', c: [433, 172, 459, 143, 445, 108] },
  { op: 'c', c: [432, 74, 407, 61, 382, 64] },
  { op: 'c', c: [339, 63, 310, 107, 282, 143] },
];

export const BRAND_MARK_PATH = BRAND_MARK_SEGMENTS.map(({ op, c }) => `${op.toUpperCase()}${c.join(' ')}`).join(' ');
