/**
 * Headmin Layout: Standard-Layout mit gruppiertem Menü, CssBaseline für Viewport.
 */

import { Layout } from 'react-admin';
import CssBaseline from '@mui/material/CssBaseline';
import { AppMenu } from './AppMenu';

export function AppLayout(props: React.ComponentProps<typeof Layout>) {
  return (
    <>
      <CssBaseline />
      <Layout {...props} menu={AppMenu} />
    </>
  );
}
