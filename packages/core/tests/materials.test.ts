import { describe, expect, expectTypeOf, it } from 'vitest';
import { materialIds, type MaterialId } from 'open-bot-avatar';
import type { AvatarMaterial } from 'open-bot-avatar/dom';
import { materials } from 'open-bot-avatar/materials';
import { fluffy } from 'open-bot-avatar/materials/fluffy';
import { glass } from 'open-bot-avatar/materials/glass';

describe('built-in material names', () => {
  it('round-trips the supported names through JSON', () => {
    expect(materialIds).toEqual(['flat', 'fluffy', 'glass']);
    expect(JSON.parse(JSON.stringify(materialIds))).toEqual(materialIds);
  });

  it('resolves every supported name to the existing renderer value', () => {
    expect(Object.keys(materials)).toEqual([...materialIds]);
    expect(materials.flat).toBe('flat');
    expect(materials.fluffy).toBe(fluffy);
    expect(materials.glass).toBe(glass);
  });

  it('types stored names separately from renderer values', () => {
    expectTypeOf(materialIds).toEqualTypeOf<readonly ['flat', 'fluffy', 'glass']>();
    expectTypeOf<MaterialId>().toEqualTypeOf<'flat' | 'fluffy' | 'glass'>();
    expectTypeOf<keyof typeof materials>().toEqualTypeOf<MaterialId>();
    expectTypeOf<(typeof materials)[MaterialId]>().toExtend<AvatarMaterial>();
  });
});
