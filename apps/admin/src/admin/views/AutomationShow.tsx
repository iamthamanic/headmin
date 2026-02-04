import { Show, SimpleShowLayout, TextField, DateField, SelectField } from 'react-admin';

export function AutomationShow() {
  return (
    <Show title="Automation">
      <SimpleShowLayout>
        <TextField source="id" label="ID" />
        <TextField source="name" label="Name" />
        <TextField source="projectId" label="Projekt-ID" />
        <TextField source="triggerEvent" label="Trigger" />
        <TextField source="actionType" label="Aktion" />
        <SelectField source="status" label="Status" choices={[
          { id: 'DISABLED', name: 'Deaktiviert' },
          { id: 'ENABLED', name: 'Aktiv' },
        ]} />
        <DateField source="createdAt" label="Erstellt" showTime />
        <DateField source="updatedAt" label="Geändert" showTime />
      </SimpleShowLayout>
    </Show>
  );
}
