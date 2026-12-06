import { barWidths, type Result } from '../domain/model/analysis';
import styles from './analysis.module.css';
function BrandChart({
  rows,
  currency,
}: {
  rows: Result['rows'];
  currency: string;
}) {
  const widths = barWidths(rows);
  return (
    <figure className={styles.chart} aria-label="Brand ranking">
      <figcaption>Value by brand</figcaption>
      {rows.map((row, i) => (
        <div key={row.brand}>
          <span>
            {row.brand} · {row.value} {currency}
          </span>
          <div aria-hidden className={styles.track}>
            <div style={{ width: widths[i] + '%' }} />
          </div>
        </div>
      ))}
    </figure>
  );
}
function ResultsTable({
  rows,
  currency,
}: {
  rows: Result['rows'];
  currency: string;
}) {
  return (
    <table className={styles.table}>
      <caption>Brand totals</caption>
      <thead>
        <tr>
          <th scope="col">Brand</th>
          <th scope="col">Value ({currency})</th>
        </tr>
      </thead>
      <tbody>
        {rows.map((row) => (
          <tr key={row.brand}>
            <th scope="row">{row.brand}</th>
            <td>{row.value}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
export function ResultView({ result }: { result: Result }) {
  const { filters, rows } = result;
  return (
    <article className={styles.results}>
      <h3>Ordered item value</h3>
      <strong className={styles.total}>
        {result.total} {filters.currency}
      </strong>
      <p>
        Applied period · {filters.start} to {filters.end} (exclusive)
      </p>
      {rows.length ? (
        <>
          <BrandChart rows={rows} currency={filters.currency} />
          <ResultsTable rows={rows} currency={filters.currency} />
        </>
      ) : (
        <p>No matching order items.</p>
      )}
      <footer>
        Snapshot {result.snapshot} · Metric {result.revision}
        <br />
        Published{' '}
        <time dateTime={result.publishedAt}>{result.publishedAt}</time>
      </footer>
    </article>
  );
}
