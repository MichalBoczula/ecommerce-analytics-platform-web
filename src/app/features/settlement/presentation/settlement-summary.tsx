import { warnings, type Result } from '../domain/model/settlement';
import s from './settlement.module.css';
function Instant({ value }: { value: string }) {
  return (
    <time dateTime={value}>{value.replace('T', ' ').replace('Z', ' UTC')}</time>
  );
}
export function SettlementSummary({
  result: r,
  prior,
}: {
  result: Result;
  prior: boolean;
}) {
  const i = r.invoices;
  return (
    <article className={s.report} aria-labelledby="settlement-title">
      <div className={s.head}>
        <h3 id="settlement-title">
          {prior ? 'Previous report' : 'Settlement report'}
        </h3>
        <span>Snapshot {r.snapshot}</span>
      </div>
      <p>
        Orders placed from {r.filters.start} to {r.filters.end} (exclusive) ·{' '}
        {r.filters.currency}
      </p>
      <div className={s.amount}>
        <span>Confirmed payments</span>
        <strong>
          {r.amount} {r.filters.currency}
        </strong>
        <span>
          {r.confirmed} of {r.cohort} orders confirmed
        </span>
      </div>
      {r.cohort === 0 ? (
        <p>No eligible orders in this period.</p>
      ) : r.confirmed === 0 ? (
        <p>No payments confirmed for these orders.</p>
      ) : null}
      <h4>Invoices for confirmed orders</h4>
      <p>
        {i.completed} completed · {i.outstanding} outstanding
      </p>
      <dl className={s.counts}>
        {(
          [
            ['Missing', i.missing],
            ['Generating', i.generating],
            ['Failed', i.failed],
          ] as const
        ).map(([label, n]) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>{n}</dd>
          </div>
        ))}
      </dl>
      {r.warnings.length > 0 && (
        <div className={s.warning}>
          <h4>Reconciliation warnings</h4>
          <ul>
            {r.warnings.map(({ code, count }) => (
              <li key={code}>
                {warnings[code]} ({count})
              </li>
            ))}
          </ul>
        </div>
      )}
      <dl className={s.source}>
        <dt>Source observation window</dt>
        <dd>
          <Instant value={r.first} /> to <Instant value={r.last} />
        </dd>
        <dt>Published</dt>
        <dd>
          <Instant value={r.published} /> · Metric {r.revision}
        </dd>
      </dl>
    </article>
  );
}
