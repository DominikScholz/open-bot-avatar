import { describe, expect, it } from 'vitest';
import { fragmentShader } from '../src/dom/glass/shaders.ts';

describe('glass shader', () => {
  // Direct3D inlines every call: a second call site multiplies the time to compile the ray tracer.
  it('calls the ray tracer from one place', () => {
    const calls = fragmentShader.match(/(?<!vec4 )\btraceRay\(/g) ?? [];
    expect(calls).toHaveLength(1);
  });
});
