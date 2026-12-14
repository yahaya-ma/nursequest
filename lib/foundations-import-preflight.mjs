const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/;
const YEAR_OR_MONTH = /^\d{4}(?:-(?:0[1-9]|1[0-2])(?:-(?:0[1-9]|[12]\d|3[01]))?)?$/;

function record(value) {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}

function validDate(value) {
  if (typeof value !== "string" || !ISO_DATE.test(value)) return false;
  const date = new Date(value + "T00:00:00Z");
  return Number.isFinite(date.getTime()) && date.toISOString().slice(0, 10) === value;
}

/**
 * Validate reference metadata and every package reference-key group before any RPC/write.
 * groups: [{ label: string, keys: string[] }]
 */
export function preflightPackageReferences(references, groups) {
  const errors = [];
  if (!Array.isArray(references) || references.length < 1 || references.length > 100) {
    return ["Package must contain 1–100 clinical references."];
  }
  const byKey = new Map();
  for (const [index, ref] of references.entries()) {
    const prefix = "Reference #" + (index + 1);
    if (!record(ref)) {
      errors.push(prefix + " must be an object.");
      continue;
    }
    const key = typeof ref.key === "string" ? ref.key.trim() : "";
    if (!/^[A-Z0-9][A-Z0-9_]{1,99}$/.test(key)) errors.push(prefix + " has an invalid key.");
    else if (byKey.has(key)) errors.push("Duplicate clinical reference key: " + key + ".");
    else byKey.set(key, ref);
    for (const field of ["title", "issuing_organization", "jurisdiction"]) {
      if (typeof ref[field] !== "string" || !ref[field].trim()) errors.push(prefix + " requires " + field + ".");
    }
    try {
      const url = new URL(ref.source_url);
      if (url.protocol !== "https:" || !url.hostname) errors.push(prefix + " source_url must be a valid HTTPS URL.");
    } catch {
      errors.push(prefix + " source_url must be a valid HTTPS URL.");
    }
    if (ref.publication_date !== undefined && ref.publication_date !== null &&
        (typeof ref.publication_date !== "string" || !YEAR_OR_MONTH.test(ref.publication_date))) {
      errors.push(prefix + " publication_date must be YYYY, YYYY-MM, YYYY-MM-DD or null.");
    }
    if (typeof ref.publication_date === "string" && ISO_DATE.test(ref.publication_date) && !validDate(ref.publication_date)) {
      errors.push(prefix + " publication_date is not a real calendar date.");
    }
    if (ref.updated_date !== undefined && ref.updated_date !== null &&
        (typeof ref.updated_date !== "string" || !YEAR_OR_MONTH.test(ref.updated_date))) {
      errors.push(prefix + " updated_date must be YYYY, YYYY-MM, YYYY-MM-DD or null.");
    }
    if (typeof ref.updated_date === "string" && ISO_DATE.test(ref.updated_date) && !validDate(ref.updated_date)) {
      errors.push(prefix + " updated_date is not a real calendar date.");
    }
    if (!validDate(ref.accessed_on)) {
      errors.push(prefix + " accessed_on must be a real YYYY-MM-DD date.");
    }
    if (ref.supports !== undefined &&
        (!Array.isArray(ref.supports) || ref.supports.length === 0 ||
         ref.supports.some(item => typeof item !== "string" || !item.trim()))) {
      errors.push(prefix + " supports must be a non-empty array of text when supplied.");
    }
    if (ref.localisation_caution !== undefined &&
        (typeof ref.localisation_caution !== "string" || !ref.localisation_caution.trim())) {
      errors.push(prefix + " localisation_caution must be non-empty text when supplied.");
    }
  }

  for (const group of groups ?? []) {
    const label = typeof group?.label === "string" && group.label.trim() ? group.label : "Package";
    if (!Array.isArray(group?.keys) || group.keys.length === 0 ||
        group.keys.some(key => typeof key !== "string" || !key.trim())) {
      errors.push(label + " must include one or more reference_keys.");
      continue;
    }
    if (new Set(group.keys).size !== group.keys.length) {
      errors.push(label + " contains duplicate reference keys.");
    }
    for (const key of group.keys) {
      if (!byKey.has(key)) errors.push(label + " contains unknown reference key: " + key + ".");
    }
  }
  return errors;
}
