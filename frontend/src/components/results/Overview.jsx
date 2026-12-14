import { buildAnalysisInsights, buildOverviewInsights } from "../../lib/overviewInsights";
import { ResultsModuleShell } from "./ResultsModuleShell";

function formatValue(value) {
  if (value === null || value === undefined || value === "") return "Unknown";
  if (Array.isArray(value)) return value.length ? value.join(", ") : "Unknown";
  if (typeof value === "object") return value.name || value.value || value.label || "Unknown";
  return String(value);
}

function RecordRow({ label, value, mono = false }) {
  return <div className="overview-record__row"><span>{label}</span><strong className={mono ? "font-mono" : ""}>{formatValue(value)}</strong></div>;
}

export function Overview({ data, onNavigate }) {
  const dns = data.dns || {};
  const whois = data.whois || {};
  const ssl = data.ssl || {};
  const ip = data.ip || {};
  const website = data.website || {};
  const tech = data.technology || {};
  const cdn = data.cdn || {};
  const analysis = buildAnalysisInsights(data);
  const insights = analysis?.observations || buildOverviewInsights(data);
  const unavailableAnalysis = analysis?.unavailable || [];
  const subdomains = data.subdomains || {};
  const scanMeta = data.scan_meta || {};
  const hasTimeout = Object.values(data.module_meta || {}).some((entry) => entry?.status === "timeout");
  const dnsCount = ["A", "AAAA", "MX", "NS", "TXT"].reduce((total, key) => total + (Array.isArray(dns[key]) ? dns[key].length : 0), 0);
  const ipCount = ip.ips?.length || (ip.address ? 1 : 0);
  const technologyCount = [tech.web_server?.name, tech.edge?.name, tech.backend?.framework, tech.cms?.name, ...(tech.frontend?.frameworks || []), ...(tech.javascript_libraries || tech.javascriptLibraries || [])].filter(Boolean).length;

  return (
    <ResultsModuleShell kicker="Orientation · returned record" title="What did HostHunter observe?" desc="A concise reading of the returned record. Start with the observations, then open a chapter to inspect the source fields behind them.">
      <div className="overview-orientation">
        {hasTimeout && (
          <div className="mb-6 border border-amber-300/70 bg-amber-50 px-3 py-3 text-[12px] leading-relaxed text-amber-900 dark:border-amber-500/30 dark:bg-amber-500/10 dark:text-amber-200">
            This scan reached its deadline before all collectors finished. Returned evidence remains visible below.
          </div>
        )}
        <section className="overview-observations" aria-labelledby="overview-observations-title">
          <div className="overview-section-label" id="overview-observations-title">Primary observations</div>
          <div className="overview-observations__list">
            {insights.map((insight, index) => (
              <article className="overview-observation" key={insight.title}>
                <span className="overview-observation__index">{String(index + 1).padStart(2, "0")}</span>
                <div className="overview-observation__content">
                  <h3>{insight.title}</h3>
                  <p>{insight.detail}</p>
                  {insight.limitations?.length > 0 && <p className="overview-observation__limitation">Limit: {insight.limitations.join(" ")}</p>}
                </div>
                {insight.focus && <button type="button" onClick={() => onNavigate(insight.focus)} className="overview-observation__action">{insight.focus === "email" ? "Email Security" : insight.focus === "tls" ? "SSL / TLS" : insight.focus.toUpperCase()} <span aria-hidden="true">↗</span></button>}
              </article>
            ))}
          </div>
        </section>

        {unavailableAnalysis.length > 0 && (
          <section className="overview-availability" aria-labelledby="overview-analysis-availability-title">
            <div className="overview-section-label" id="overview-analysis-availability-title">Correlation coverage</div>
            <p className="overview-availability__note">Some relationships could not be evaluated from the returned evidence.</p>
            <div className="overview-availability__list">
              {unavailableAnalysis.map((item) => <div className="overview-availability__row" key={item.id}><span>{item.id}</span><strong className="is-unavailable">{item.reason}</strong></div>)}
            </div>
          </section>
        )}

        <section className="overview-record" aria-labelledby="overview-record-title">
          <div className="overview-section-label" id="overview-record-title">Record summary</div>
          <div className="overview-record__grid">
            <RecordRow label="DNS records" value={dnsCount} mono />
            <RecordRow label="Resolved addresses" value={ipCount} mono />
            <RecordRow label="Registrar" value={whois.registrar} />
            <RecordRow label="HTTP status" value={website.status_code} mono />
            <RecordRow label="Technology signals" value={technologyCount} mono />
            <RecordRow label="CDN state" value={cdn.detected === true ? "Detected" : cdn.detected === false ? "No supported match" : "Unknown"} />
            <RecordRow label="Certificate-observed names" value={subdomains.returned_count} mono />
            {typeof ssl.days_until_expiry === "number" && <RecordRow label="TLS expiry" value={`${ssl.days_until_expiry} days`} mono />}
            {typeof scanMeta.duration_seconds === "number" && <RecordRow label="Scan duration" value={`${scanMeta.duration_seconds.toFixed(2)} s`} mono />}
          </div>
        </section>
      </div>
    </ResultsModuleShell>
  );
}
