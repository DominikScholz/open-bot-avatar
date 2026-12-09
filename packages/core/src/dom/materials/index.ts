import type { MaterialId } from '../../materials.ts';
import { fluffy } from './fluffy.ts';
import { glass } from './glass.ts';
import type { AvatarMaterial } from './material.ts';

/** Resolve stored names to renderer values. Importing this lookup includes every built-in finish. */
export const materials = { flat: 'flat', fluffy, glass } as const satisfies Record<MaterialId, AvatarMaterial>;
