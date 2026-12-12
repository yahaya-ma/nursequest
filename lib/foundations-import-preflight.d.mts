export interface ReferenceKeyGroup { label: string; keys: unknown; }
export declare function preflightPackageReferences(
  references: unknown,
  groups: ReferenceKeyGroup[]
): string[];
