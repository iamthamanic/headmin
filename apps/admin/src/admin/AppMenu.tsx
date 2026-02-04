/**
 * Headmin App-Menü: gruppierte Sidebar mit Icons für klare Orientierung.
 */

import * as React from 'react';
import { Menu } from 'react-admin';
import FolderIcon from '@mui/icons-material/Folder';
import DescriptionIcon from '@mui/icons-material/Description';
import BugReportIcon from '@mui/icons-material/BugReport';
import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome';
import StorageIcon from '@mui/icons-material/Storage';
import MapIcon from '@mui/icons-material/Map';
import ExtensionIcon from '@mui/icons-material/Extension';
import LabelIcon from '@mui/icons-material/Label';
import ReleaseIcon from '@mui/icons-material/NewReleases';
import { Box, Typography } from '@mui/material';

const menuGroups = [
  {
    label: 'Inhalt',
    items: [
      { to: '/projects', label: 'Projekte', icon: <FolderIcon /> },
      { to: '/forms', label: 'Formulare', icon: <DescriptionIcon /> },
      { to: '/issues', label: 'Issues', icon: <BugReportIcon /> },
    ],
  },
  {
    label: 'CMS',
    items: [
      { to: '/cmsConnections', label: 'CMS-Verbindungen', icon: <StorageIcon /> },
      { to: '/cmsMappings', label: 'CMS-Mappings', icon: <MapIcon /> },
    ],
  },
  {
    label: 'Integrationen',
    items: [
      { to: '/integrationTemplates', label: 'Externe Tools', icon: <ExtensionIcon /> },
      { to: '/integrationTags', label: 'Tags', icon: <LabelIcon /> },
      { to: '/tagReleases', label: 'Releases', icon: <ReleaseIcon /> },
    ],
  },
  {
    label: 'Automatisierung',
    items: [
      { to: '/automations', label: 'Automations', icon: <AutoAwesomeIcon /> },
    ],
  },
];

export function AppMenu() {
  return (
    <Menu hasDashboard>
      {menuGroups.map((group) => (
        <Box key={group.label} sx={{ mt: 2, flexShrink: 0, minWidth: 0, '&:first-of-type': { mt: 0 } }}>
          <Typography
            variant="overline"
            sx={{
              px: 2,
              py: 0.5,
              display: 'block',
              color: 'text.secondary',
              fontWeight: 600,
              fontSize: '0.7rem',
              letterSpacing: '0.08em',
              whiteSpace: 'nowrap',
              overflow: 'visible',
            }}
          >
            {group.label}
          </Typography>
          {group.items.map((item) => (
            <Menu.Item
              key={item.to}
              to={item.to}
              primaryText={item.label}
              leftIcon={item.icon}
            />
          ))}
        </Box>
      ))}
    </Menu>
  );
}
