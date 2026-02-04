import { List, Datagrid, TextField, DateField, SelectField, NumberField, ShowButton } from 'react-admin';
import { Box, Typography } from '@mui/material';
import { EmptyState } from '../components/EmptyState';
import { ResponsiveList } from '../components/ResponsiveList';

const statusLabels: Record<string, string> = { DRAFT: 'Entwurf', PUBLISHED: 'Veröffentlicht' };

const listEmpty = (
  <EmptyState
    title="Noch keine CMS-Mappings"
    description="Mappings gehören zu einer CMS-Verbindung. Erst Verbindung anlegen, dann hier ein Mapping erstellen und veröffentlichen."
  />
);

export function CmsMappingList() {
  return (
    <>
      <Box sx={{ mb: 2, px: { xs: 0 }, maxWidth: '100%' }}>
        <Typography variant="body2" color="text.secondary" sx={{ wordBreak: 'break-word' }}>
          Mapping definiert, wie CMS-Inhalte mit Headmin verknüpft werden. Nach dem Veröffentlichen kann es pro Umgebung aktiviert werden.
        </Typography>
      </Box>
      <List title="CMS-Mappings" sort={{ field: 'createdAt', order: 'DESC' }} empty={listEmpty}>
        <ResponsiveList
          primaryText={(r) => `v${(r as any).version ?? '?'} · ${(r as any).connectionId ?? '–'}`}
          secondaryText={(r) => statusLabels[(r as any).status] ?? (r as any).status ?? ''}
        >
          <Datagrid rowClick="show" bulkActionButtons={false}>
            <TextField source="connectionId" label="Verbindung-ID" />
            <NumberField source="version" label="Version" />
            <SelectField source="status" label="Status" choices={[
              { id: 'DRAFT', name: 'Entwurf' },
              { id: 'PUBLISHED', name: 'Veröffentlicht' },
            ]} />
            <DateField source="createdAt" label="Erstellt" showTime />
            <ShowButton />
          </Datagrid>
        </ResponsiveList>
      </List>
    </>
  );
}
