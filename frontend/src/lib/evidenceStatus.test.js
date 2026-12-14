import test from "node:test";
import assert from "node:assert/strict";
import { getSemantic } from "./semantic.js";
import { getDkimDisplayState, getDnsPresentation, getModuleEvidenceStatus } from "./evidenceStatus.js";

test("semantic map preserves Complete, Partial, truncated, and Expired labels", () => {
  assert.equal(getSemantic("Complete").label, "Complete");
  assert.equal(getSemantic("Partial").label, "Partial");
  assert.equal(getSemantic("Partial · truncated").label, "Partial · truncated");
  assert.equal(getSemantic("Expired").label, "Expired");
});

test("getModuleEvidenceStatus reads module_meta states and unresolved DNS types", () => {
  const data = {
    module_meta: {
      dns: { status: "partial", duration_seconds: 5.1, unresolved_record_types: ["MX", "TXT"] },
      whois: { status: "timeout", duration_seconds: 20.0 },
      ip: { status: "partial", duration_seconds: 1.4 },
      ssl: { status: "complete", duration_seconds: 0.8 },
    },
    errors: { dns: "DNS lookup timed out", whois: "Collector did not finish before the scan deadline" },
  };

  assert.deepEqual(getModuleEvidenceStatus(data, "dns"), {
    status: "partial",
    badge: "partial",
    isPartial: true,
    isUnavailable: false,
    durationSeconds: 5.1,
    unresolvedRecordTypes: ["MX", "TXT"],
  });
  assert.equal(getModuleEvidenceStatus(data, "whois").badge, "timeout");
  assert.equal(getModuleEvidenceStatus(data, "whois").isUnavailable, true);
  assert.equal(getModuleEvidenceStatus(data, "ip").badge, "partial");
  assert.equal(getModuleEvidenceStatus(data, "ssl").badge, null);
});

test("getDkimDisplayState distinguishes false from unknown and surfaces supported true", () => {
  assert.deepEqual(getDkimDisplayState({ supported: true, selector: "google" }), {
    label: "Detected",
    confirmed: true,
  });
  assert.deepEqual(getDkimDisplayState({ supported: false }), {
    label: "Not Detected",
    confirmed: false,
  });
  assert.deepEqual(getDkimDisplayState({ supported: "Unknown" }), {
    label: "Unknown",
    confirmed: false,
  });
});

test("getDnsPresentation keeps partial DNS records visible when some types resolved", () => {
  const partialDns = { A: ["93.184.215.14"], AAAA: [], MX: [], NS: [], TXT: [] };
  const view = getDnsPresentation(
    partialDns,
    { status: "partial", unresolved_record_types: ["MX", "NS", "TXT"] },
    "DNS lookup timed out",
  );

  assert.equal(view.showRecords, true);
  assert.equal(view.isPartial, true);
  assert.deepEqual(view.unresolvedTypes, ["MX", "NS", "TXT"]);

  const unavailableView = getDnsPresentation(
    { A: [], AAAA: [], MX: [], NS: [], TXT: [] },
    { status: "unavailable", unresolved_record_types: ["A", "AAAA", "MX", "NS", "TXT"] },
    "DNS lookup timed out",
  );
  assert.equal(unavailableView.showRecords, false);
});
