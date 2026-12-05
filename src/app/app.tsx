import { Provider } from 'react-redux';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import { WorkspacePage } from './features/workspace/presentation/workspace-page';
import { createAppStore } from './store';
const store = createAppStore();
const theme = createTheme({
  palette: { primary: { main: '#175448' } },
  typography: {
    fontFamily: '"DM Sans",system-ui,sans-serif',
    button: { textTransform: 'none', fontWeight: 700 },
  },
});
export function App() {
  return (
    <Provider store={store}>
      <ThemeProvider theme={theme}>
        <WorkspacePage />
      </ThemeProvider>
    </Provider>
  );
}
