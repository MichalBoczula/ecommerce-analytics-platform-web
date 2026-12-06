import { AnalysisPanel } from '../../analysis/presentation/analysis-panel';
import Button from '@mui/material/Button';
import { useWorkspaceFacade } from '../application/use-workspace-facade';
import styles from './workspace-page.module.css';
const content = {
  builder: {
    label: 'Query Builder',
    heading: 'Build a query',
    description:
      'Compare ordered item value by brand. Created and paid orders are valued at their historical prices.',
    example: 'Order value · By brand · November',
  },
  semantic: {
    label: 'Ask AI',
    heading: 'Ask a business question',
    description:
      'Once the semantic service is connected, describe the analysis in your own words.',
    example: 'Which brands led by order value in November?',
  },
} as const;
export function WorkspacePage() {
  const { mode, choose } = useWorkspaceFacade();
  const current = content[mode];
  return (
    <div className={styles.shell}>
      <header>
        <strong>
          <i aria-hidden="true" />
          Commerce Analytics
        </strong>
        <span>Analytics workspace</span>
      </header>
      <main>
        <p className={styles.overline}>Analysis workspace</p>
        <h1>Explore your store</h1>
        <p>Choose how you want to start an analysis.</p>
        <div role="group" aria-label="Analysis mode" className={styles.actions}>
          {(['builder', 'semantic'] as const).map((key) => (
            <Button
              key={key}
              type="button"
              disableElevation
              variant={mode === key ? 'contained' : 'outlined'}
              aria-pressed={mode === key}
              onClick={() => choose(key)}
            >
              {content[key].label}
            </Button>
          ))}
        </div>
        <section aria-live="polite" aria-labelledby="mode-title">
          <p className={styles.overline}>Selected mode</p>
          <h2 id="mode-title">{current.heading}</h2>
          <p>{current.description}</p>
          {mode === 'builder' ? (
            <AnalysisPanel />
          ) : (
            <aside>
              <span>Example analysis</span>
              <strong>{current.example}</strong>
            </aside>
          )}
        </section>
        <footer>Commerce Analytics · Manual analysis</footer>
      </main>
    </div>
  );
}
