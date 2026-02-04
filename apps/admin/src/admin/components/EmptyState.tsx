/**
 * EmptyState – Leere Liste mit klarem Hinweis und nächstem Schritt (Create).
 * Wird in List-Views verwendet, damit Laien wissen, was als Nächstes zu tun ist.
 */

import { Box, Typography } from '@mui/material';
import { CreateButton } from 'react-admin';

export interface EmptyStateProps {
  title: string;
  description: string;
  showCreate?: boolean;
}

export function EmptyState({ title, description, showCreate = true }: EmptyStateProps) {
  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: 280,
        p: { xs: 2, sm: 3, md: 4 },
        textAlign: 'center',
        bgcolor: 'background.paper',
        borderRadius: 2,
        border: '1px dashed',
        borderColor: 'divider',
        width: '100%',
        maxWidth: '100%',
        boxSizing: 'border-box',
      }}
    >
      <Typography variant="h6" sx={{ fontWeight: 600, mb: 1, wordBreak: 'break-word' }}>
        {title}
      </Typography>
      <Typography variant="body2" color="text.secondary" sx={{ mb: 3, maxWidth: 400, wordBreak: 'break-word' }}>
        {description}
      </Typography>
      {showCreate && (
        <CreateButton variant="contained" size="medium" />
      )}
    </Box>
  );
}
