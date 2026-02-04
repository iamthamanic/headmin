import { Show, SimpleShowLayout, TextField, DateField } from 'react-admin';

export function IntegrationTemplateShow() {
  return (
    <Show title="Integration-Template">
      <SimpleShowLayout>
        <TextField source="id" label="ID" />
        <TextField source="name" label="Name" />
        <TextField source="providerKey" label="Provider" />
        <TextField source="projectId" label="Projekt-ID" emptyText="–" />
        <DateField source="createdAt" label="Erstellt" showTime />
      </SimpleShowLayout>
    </Show>
  );
}
