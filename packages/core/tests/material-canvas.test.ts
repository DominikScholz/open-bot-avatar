// @vitest-environment jsdom
import { beforeEach, describe, expect, it } from 'vitest';
import { fluffy } from '../src/dom/materials/fluffy.ts';
import { glass } from '../src/dom/materials/glass.ts';
import { getExample } from '../src/examples.ts';
import { preparedVolume, viewBasis } from '../src/render.ts';

// jsdom has no WebGL. This context records only how wide the painted corner is.
let painted = 0;
beforeEach(() => {
  painted = 0;
  let scissored = false, box = 0, view = 0;
  const draw = () => { painted = Math.max(painted, view); };
  const calls: Record<string, (...args: number[]) => unknown> = {
    enable: (cap) => { if (cap === 1) scissored = true; },
    disable: (cap) => { if (cap === 1) scissored = false; },
    scissor: (_x, _y, width) => { box = width; },
    viewport: (_x, _y, width) => { view = width; },
    clear: (mask) => { if (mask & 2 && (!scissored || box >= painted)) painted = 0; },
    drawArrays: draw, drawElements: draw, drawArraysInstanced: draw,
    isContextLost: () => false,
    getImageData: () => ({ data: [0, 0, 0, 255] }),
  };
  const constants: Record<string, number> = { SCISSOR_TEST: 1, COLOR_BUFFER_BIT: 2, DEPTH_BUFFER_BIT: 4 };
  const context = new Proxy({}, { get: (_, name: string) => calls[name] ?? constants[name] ?? (/^[A-Z]/.test(name) ? 0 : () => ({})), set: () => true });
  HTMLCanvasElement.prototype.getContext = (() => context) as unknown as typeof HTMLCanvasElement.prototype.getContext;
});

describe('the canvas the avatars of a material share', () => {
  it.each([fluffy, glass])('holds nothing of a larger avatar around a smaller one ($id)', (material) => {
    const { vol } = preparedVolume(getExample('mug')!);
    const render = (scale: number) => material.render(vol, viewBasis(0, 0), { color: '#1f7cf2', ink: '#151515', eyes: [] }, scale)!;
    const large = render(2);
    expect(painted).toBe(large.size);
    const small = render(0.5);
    expect(small.canvas).toBe(large.canvas);
    expect(painted).toBe(small.size);
  });
});
