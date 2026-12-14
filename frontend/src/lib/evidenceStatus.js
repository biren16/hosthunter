const MODULE_STATUSES = new Set(["complete", "partial", "unavailable", "timeout", "error"]);
const UNAVAILABLE_STATUSES = new Set(["unavailable", "timeout", "error"]);
const DNS_RECORD_TYPES = ["A", "AAAA", "MX", "NS", "TXT"];

export function getModuleEvidenceStatus(data, moduleKey) {
  const meta = data?.module_meta?.[moduleKey];
  const hasError = Boolean(data?.errors?.[moduleKey]);
  const status = MODULE_STATUSES.has(meta?.status)
    ? meta.status
    : hasError
      ? "unavailable"
      : "complete";

  return {
    status,
    badge: status === "complete" ? null : status,
    isPartial: status === "partial",
    isUnavailable: UNAVAILABLE_STATUSES.has(status),
    durationSeconds: typeof meta?.duration_seconds === "number" ? meta.duration_seconds : null,
    unresolvedRecordTypes: Array.isArray(meta?.unresolved_record_types) ? meta.unresolved_record_types : [],
  };
}

export function getDkimDisplayState(dkim) {
  if (dkim?.supported === true) return { label: "Detected", confirmed: true };
  if (dkim?.supported === false) return { label: "Not Detected", confirmed: false };
  if (dkim?.enabled === true) return { label: "Detected", confirmed: true };
  if (dkim?.enabled === false) return { label: "Not Detected", confirmed: false };
  return { label: "Unknown", confirmed: false };
}

export function getDnsPresentation(dnsPayload, moduleMeta, error) {
  const unresolvedTypes = Array.isArray(moduleMeta?.unresolved_record_types)
    ? moduleMeta.unresolved_record_types
    : [];
  const isPartial = moduleMeta?.status === "partial";

  if (!dnsPayload) {
    return { showRecords: false, isPartial, unresolvedTypes };
  }

  const hasRecords = DNS_RECORD_TYPES.some(
    (type) => Array.isArray(dnsPayload[type]) && dnsPayload[type].length > 0,
  );
  const showRecords = Boolean((hasRecords && (isPartial || !error)) || !error);

  return { showRecords, isPartial, unresolvedTypes };
}
