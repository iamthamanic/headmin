import { Show, SimpleShowLayout, TextField, DateField, SelectField } from 'react-admin';

export function IntegrationTagShow() {
  return (
    <Show title="Integration-Tag">
      <SimpleShowLayout>
        <TextField source="id" label="ID" />
        <TextField source="name" label="Name" />
        <TextField source="projectId" label="Projekt-ID" />
        <TextField source="templateId" label="Template-ID" />
        <SelectField source="status" label="Status" choices={[
          { id: 'DRAFT', name: 'Entwurf' },
          { id: 'PUBLISHED', name: 'Veröffentlicht' },
          { id: 'ARCHIVED', name: 'Archiviert' },
        ]} />
        <DateField source="createdAt" label="Erstellt" showTime />
        <DateField source="updatedAt" label="Geändert" showTime />
      </SimpleShowLayout>
    </Show>
  );
}
