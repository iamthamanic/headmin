/**
 * CmsMappingCreate – Mapping anlegen mit Issue-Ingestion (Content Type, Feld-Mappings).
 */

import { Create, SimpleForm, SelectInput, BooleanInput, TextInput, required } from 'react-admin';
import { Box, Typography } from '@mui/material';
import { useGetList } from 'react-admin';

export function CmsMappingCreate() {
  const { data: connections = [] } = useGetList('cmsConnections', { pagination: { page: 1, perPage: 200 }, sort: { field: 'name', order: 'ASC' } });

  const transform = (data: any) => {
    const mappingJson: any = {};
    if (data.issueIngestionEnabled) {
      mappingJson.issueIngestion = {
        enabled: true,
        contentTypeOrComponent: data.contentTypeOrComponent || '',
        fieldMappings: {
          title: data.fieldMappingTitle || 'title',
          body: data.fieldMappingBody || 'body',
          component: data.fieldMappingComponent || 'component',
          field: data.fieldMappingField || 'field'
        }
      };
    }
    return {
      connectionId: data.connectionId,
      mappingJson
    };
  };

  return (
    <Create title="Mapping anlegen" transform={transform}>
      <SimpleForm>
        <SelectInput source="connectionId" label="CMS-Verbindung" choices={(connections as any[]).map((c) => ({ id: c.id, name: `${c.name} (${c.provider})` }))} validate={[required()]} fullWidth />
        <Typography variant="subtitle2" sx={{ mt: 2, mb: 1 }}>Issue-Ingestion</Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
          Aktivieren, um CMS-Inhalte (z. B. Kommentare) als Issues in Headmin zu übernehmen.
        </Typography>
        <BooleanInput source="issueIngestionEnabled" label="Issue-Ingestion aktivieren" defaultValue={false} />
        <Box sx={{ pl: 2, borderLeft: 2, borderColor: 'divider', mt: 1 }}>
          <TextInput source="contentTypeOrComponent" label="Content Type / Komponente" placeholder="z. B. comment" fullWidth />
          <TextInput source="fieldMappingTitle" label="CMS-Feld → Issue Titel" placeholder="title" fullWidth />
          <TextInput source="fieldMappingBody" label="CMS-Feld → Body (optional)" placeholder="body" fullWidth />
          <TextInput source="fieldMappingComponent" label="CMS-Feld → Komponente (optional)" placeholder="component" fullWidth />
          <TextInput source="fieldMappingField" label="CMS-Feld → Feld (optional)" placeholder="field" fullWidth />
        </Box>
      </SimpleForm>
    </Create>
  );
}
