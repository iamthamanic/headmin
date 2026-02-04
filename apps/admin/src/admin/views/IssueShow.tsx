import { Show, SimpleShowLayout, TextField, DateField, SelectField } from 'react-admin';

export function IssueShow() {
  return (
    <Show title="Issue">
      <SimpleShowLayout>
        <TextField source="id" label="ID" />
        <TextField source="title" label="Titel" />
        <TextField source="projectId" label="Projekt-ID" />
        <SelectField source="status" label="Status" choices={[
          { id: 'OPEN', name: 'Offen' },
          { id: 'IN_PROGRESS', name: 'In Bearbeitung' },
          { id: 'RESOLVED', name: 'Erledigt' },
        ]} />
        <SelectField source="source" label="Quelle" choices={[
          { id: 'MANUAL', name: 'Manuell' },
          { id: 'CMS_COMMENT', name: 'CMS-Kommentar' },
        ]} />
        <TextField source="cmsRefId" label="CMS-Ref" emptyText="–" />
        <TextField source="component" label="Komponente" emptyText="–" />
        <TextField source="field" label="Feld" emptyText="–" />
        <TextField source="confidence" label="Konfidenz" emptyText="–" />
        <DateField source="createdAt" label="Erstellt" showTime />
        <DateField source="updatedAt" label="Geändert" showTime />
      </SimpleShowLayout>
    </Show>
  );
}
