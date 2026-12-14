declare module "@/lib/foundations-import-preflight.mjs" {
  export interface ReferenceKeyGroup { label: string; keys: unknown; }
  export function preflightPackageReferences(
    references: unknown,
    groups: ReferenceKeyGroup[]
  ): string[];
}
