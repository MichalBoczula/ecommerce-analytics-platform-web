import { SettlementPanel } from '../../settlement/presentation/settlement-panel';
import { AskAiPanel } from '../../questions/presentation/ask-ai-panel';
import { AnalysisPanel } from '../../analysis/presentation/analysis-panel';
import Button from '@mui/material/Button';
import { useWorkspaceFacade } from '../application/use-workspace-facade';
import styles from './workspace-page.module.css';
const content = {
  settlement: {
    label: 'Payments & invoices',
    heading: 'Track order settlements',
    description:
      'Select when orders were placed. Payments and invoices reflect the published snapshot, including later confirmations. Cancelled orders are excluded.',
  },
  builder: {
    label: 'Query Builder',
    heading: 'Build a query',
    description:
      'Compare ordered item value by brand. Created and paid orders are valued at their historical prices.',
  },
  semantic: {
    label: 'Ask AI',
    heading: 'Ask a business question',
    description:
      'Describe an analysis in English or Polish. Review the proposed filters before querying your data.',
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
          {(['builder', 'semantic', 'settlement'] as const).map((key) => (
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
          ) : mode === 'settlement' ? (
            <SettlementPanel />
          ) : (
            <AskAiPanel />
          )}
        </section>
        <footer>Commerce Analytics · Analysis workspace</footer>
      </main>
    </div>
  );
}
