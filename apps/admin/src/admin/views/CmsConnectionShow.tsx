import { Show, SimpleShowLayout, TextField, DateField, SelectField } from 'react-admin';

export function CmsConnectionShow() {
  return (
    <Show title="CMS-Verbindung">
      <SimpleShowLayout>
        <TextField source="id" label="ID" />
        <TextField source="name" label="Name" />
        <TextField source="projectId" label="Projekt-ID" />
        <SelectField source="provider" label="Provider" choices={[{ id: 'STORYBLOK', name: 'Storyblok' }]} />
        <SelectField source="status" label="Status" choices={[
          { id: 'ACTIVE', name: 'Aktiv' },
          { id: 'DISABLED', name: 'Deaktiviert' },
        ]} />
        <DateField source="createdAt" label="Erstellt" showTime />
        <DateField source="updatedAt" label="Geändert" showTime />
      </SimpleShowLayout>
    </Show>
  );
}
