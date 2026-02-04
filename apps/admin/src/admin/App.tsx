import { Admin } from 'react-admin';
import { dataProvider } from './dataProvider';
import { authProvider } from './authProvider';
import { resources } from './resources';
import { theme } from './theme';
import { AppLayout } from './AppLayout';
import { Dashboard } from './Dashboard';

export function AdminApp() {
  return (
    <Admin
      dataProvider={dataProvider}
      authProvider={authProvider}
      theme={theme}
      layout={AppLayout}
      dashboard={Dashboard}
      title="Headmin"
      requireAuth
    >
      {resources}
    </Admin>
  );
}
