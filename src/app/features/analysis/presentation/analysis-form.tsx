import Button from '@mui/material/Button';
import styles from './analysis.module.css';
import type { Filters } from '../domain/model/analysis';
export function AnalysisForm({
  filters,
  update,
  loading,
  run,
}: {
  filters: Filters;
  update: (p: Partial<Filters>) => void;
  loading: boolean;
  run: () => void;
}) {
  const valid = Boolean(
    filters.start && filters.end && filters.start < filters.end,
  );
  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        if (valid && !loading) run();
      }}
    >
      <div className={styles.fields}>
        <label>
          Start date
          <input
            type="date"
            required
            value={filters.start}
            onChange={(e) => update({ start: e.target.value })}
          />
        </label>
        <label>
          End date (exclusive)
          <input
            type="date"
            required
            value={filters.end}
            onChange={(e) => update({ end: e.target.value })}
          />
        </label>
        <label>
          Currency
          <select
            value={filters.currency}
            onChange={(e) =>
              update({ currency: e.target.value === 'EUR' ? 'EUR' : 'PLN' })
            }
          >
            <option>PLN</option>
            <option>EUR</option>
          </select>
        </label>
      </div>
      <p>Dates use Europe/Warsaw. The end date is excluded.</p>
      {!valid && <p role="alert">Choose an end date after the start date.</p>}
      <Button variant="contained" type="submit" disabled={!valid || loading}>
        Run analysis
      </Button>
    </form>
  );
}
