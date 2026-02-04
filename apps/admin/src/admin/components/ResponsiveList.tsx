/**
 * ResponsiveList – auf kleinen Screens Kartenliste (SimpleList), ab md Tabelle (Datagrid).
 * Touch-freundlich auf Mobile, volle Tabelle auf Desktop. Plug-and-play.
 */

import { useMediaQuery } from '@mui/material';
import { ReactNode } from 'react';
import { SimpleList } from 'react-admin';
import type { RaRecord } from 'react-admin';

export interface ResponsiveListProps {
  children: ReactNode;
  primaryText?: (record: RaRecord) => string;
  secondaryText?: (record: RaRecord) => string;
  tertiaryText?: (record: RaRecord) => string;
}

const defaultPrimary = (r: RaRecord) => (r as any).name ?? (r as any).title ?? r.id ?? '–';
const defaultSecondary = (r: RaRecord) => (r as any).status ?? (r as any).slug ?? '';

export function ResponsiveList({
  children,
  primaryText = defaultPrimary,
  secondaryText = defaultSecondary,
  tertiaryText,
}: ResponsiveListProps) {
  const isSmall = useMediaQuery((theme: any) => theme.breakpoints.down('md'), { noSsr: true });

  const TOUCH_MIN = 44;
  if (isSmall) {
    return (
      <SimpleList
        primaryText={primaryText}
        secondaryText={secondaryText}
        tertiaryText={tertiaryText}
        linkType="show"
        sx={{
          '& .RaSimpleList-primary': { fontWeight: 600 },
          '& .RaSimpleList-item': { minHeight: Math.max(56, TOUCH_MIN), padding: '12px 16px' },
          '& .RaSimpleList-link': { minHeight: 'inherit', padding: 0 },
        }}
      />
    );
  }

  return <>{children}</>;
}
