/**
 * IssueList – Bug-Tracker-UI wie Referenzbild: Header, Status-Tabs, Suche/Filter, Tabelle.
 */

import { useState, useEffect } from 'react';
import { List, useListContext, useDataProvider, ShowButton, EditButton, useNotify, useRefresh } from 'react-admin';
import {
  Box,
  Typography,
  Button,
  TextField as MuiTextField,
  InputAdornment,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  ToggleButtonGroup,
  ToggleButton,
  MenuItem,
  Select,
  FormControl,
  InputLabel
} from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import FileDownloadIcon from '@mui/icons-material/FileDownload';
import RefreshIcon from '@mui/icons-material/Refresh';
import HourglassEmptyIcon from '@mui/icons-material/HourglassEmpty';

const statusLabels: Record<string, string> = {
  OPEN: 'Offen',
  IN_PROGRESS: 'Analysiert',
  RESOLVED: 'Erledigt'
};

interface IssueCounts {
  total: number;
  open: number;
  inProgress: number;
  resolved: number;
}

function IssuesToolbar({
  counts,
  statusFilter,
  onStatusFilter,
  search,
  onSearch,
  componentFilter,
  onComponentFilter,
  dateFrom,
  dateTo,
  onDateFrom,
  onDateTo,
  onExport,
  onRefresh
}: {
  counts: IssueCounts | null;
  statusFilter: string;
  onStatusFilter: (v: string) => void;
  search: string;
  onSearch: (v: string) => void;
  componentFilter: string;
  onComponentFilter: (v: string) => void;
  dateFrom: string;
  dateTo: string;
  onDateFrom: (v: string) => void;
  onDateTo: (v: string) => void;
  onExport: () => void;
  onRefresh: () => void;
}) {
  return (
    <Box sx={{ mb: 2 }}>
      <Box sx={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 1, mb: 2 }}>
        <ToggleButtonGroup
          value={statusFilter}
          exclusive
          onChange={(_, v) => v != null && onStatusFilter(v)}
          size="small"
          sx={{ flexWrap: 'wrap' }}
        >
          <ToggleButton value="">{counts ? `${counts.total} Gesamt` : '0 Gesamt'}</ToggleButton>
          <ToggleButton value="OPEN">{counts ? `${counts.open} Offen` : '0 Offen'}</ToggleButton>
          <ToggleButton value="IN_PROGRESS">{counts ? `${counts.inProgress} Analysiert` : '0 Analysiert'}</ToggleButton>
        </ToggleButtonGroup>
        <Box sx={{ flex: 1, minWidth: 0 }} />
        <Button startIcon={<FileDownloadIcon />} onClick={onExport} size="small">
          Export
        </Button>
        <Button startIcon={<RefreshIcon />} onClick={onRefresh} size="small">
          Aktualisieren
        </Button>
      </Box>
      <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2, alignItems: 'center' }}>
        <MuiTextField
          size="small"
          placeholder="Suche nach Bug, Komponente, Feld…"
          value={search}
          onChange={(e) => onSearch(e.target.value)}
          InputProps={{ startAdornment: <InputAdornment position="start"><SearchIcon /></InputAdornment> }}
          sx={{ minWidth: 260 }}
        />
        <FormControl size="small" sx={{ minWidth: 160 }}>
          <InputLabel>Komponente</InputLabel>
          <Select value={componentFilter} label="Komponente" onChange={(e) => onComponentFilter(e.target.value)}>
            <MenuItem value="">Alle</MenuItem>
            <MenuItem value="__none__">(Keine)</MenuItem>
          </Select>
        </FormControl>
        <MuiTextField type="date" size="small" label="Von" value={dateFrom} onChange={(e) => onDateFrom(e.target.value)} InputLabelProps={{ shrink: true }} sx={{ minWidth: 140 }} />
        <MuiTextField type="date" size="small" label="Bis" value={dateTo} onChange={(e) => onDateTo(e.target.value)} InputLabelProps={{ shrink: true }} sx={{ minWidth: 140 }} />
      </Box>
    </Box>
  );
}

function IssuesTable() {
  const { data, total, isLoading } = useListContext();
  if (isLoading) {
    return (
      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: 280, gap: 1 }}>
        <HourglassEmptyIcon sx={{ color: 'text.secondary' }} />
        <Typography color="text.secondary">Lädt Bugs…</Typography>
      </Box>
    );
  }
  if (!data?.length) {
    return (
      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: 280, gap: 1 }}>
        <Typography color="text.secondary">Keine Bugs</Typography>
      </Box>
    );
  }
  return (
    <>
      <TableContainer component={Paper} variant="outlined" sx={{ overflowX: 'auto' }}>
        <Table size="small">
          <TableHead>
            <TableRow sx={{ bgcolor: 'action.hover' }}>
              <TableCell sx={{ fontWeight: 600 }}>#</TableCell>
              <TableCell sx={{ fontWeight: 600 }}>DATUM</TableCell>
              <TableCell sx={{ fontWeight: 600 }}>KOMPONENTE</TableCell>
              <TableCell sx={{ fontWeight: 600 }}>FELD</TableCell>
              <TableCell sx={{ fontWeight: 600 }}>BUG-BESCHREIBUNG</TableCell>
              <TableCell sx={{ fontWeight: 600 }}>STATUS</TableCell>
              <TableCell sx={{ fontWeight: 600 }}>KONFIDENZ</TableCell>
              <TableCell sx={{ fontWeight: 600 }} align="right">AKTION</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {data.map((row: any, idx: number) => (
              <TableRow key={row.id} hover>
                <TableCell>{idx + 1}</TableCell>
                <TableCell>{row.createdAt ? new Date(row.createdAt).toLocaleString('de-DE') : '–'}</TableCell>
                <TableCell>{row.component ?? (row.cmsRef?.type ?? '–')}</TableCell>
                <TableCell>{row.field ?? (row.cmsRef?.slug ?? '–')}</TableCell>
                <TableCell sx={{ maxWidth: 280 }}>{row.title ?? '–'}</TableCell>
                <TableCell>{statusLabels[row.status] ?? row.status}</TableCell>
                <TableCell>{row.confidence != null ? String(Math.round((row.confidence as number) * 100)) + '%' : '–'}</TableCell>
                <TableCell align="right">
                  <ShowButton record={row} />
                  <EditButton record={row} />
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
      <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
        {data.length} von {total} Bugs
      </Typography>
    </>
  );
}

export function IssueList() {
  const dataProvider = useDataProvider();
  const notify = useNotify();
  const refresh = useRefresh();
  const [counts, setCounts] = useState<IssueCounts | null>(null);
  const [statusFilter, setStatusFilter] = useState('');
  const [search, setSearch] = useState('');
  const [componentFilter, setComponentFilter] = useState('');
  const [dateFrom, setDateFrom] = useState('');
  const [dateTo, setDateTo] = useState('');

  useEffect(() => {
    dataProvider
      .getList('issues', { filter: {}, pagination: { page: 1, perPage: 1 }, sort: { field: 'createdAt', order: 'DESC' } })
      .then((r: any) => r.counts && setCounts(r.counts))
      .catch(() => setCounts({ total: 0, open: 0, inProgress: 0, resolved: 0 }));
  }, [dataProvider, statusFilter]);

  const filter: Record<string, string> = {};
  if (statusFilter) filter.status = statusFilter;
  if (search) filter.search = search;
  if (componentFilter === '__none__') filter.component = '';
  else if (componentFilter) filter.component = componentFilter;
  if (dateFrom) filter.dateFrom = dateFrom;
  if (dateTo) filter.dateTo = dateTo;

  const handleExport = () => {
    const token = typeof window !== 'undefined' ? window.localStorage.getItem('headmin_token') : null;
    const base = typeof window !== 'undefined' ? '/api' : '';
    const q = new URLSearchParams(filter);
    q.set('format', 'csv');
    fetch(`${base}/issues/export?${q}`, { headers: token ? { Authorization: `Bearer ${token}` } : {} })
      .then((r) => r.text())
      .then((csv) => {
        const a = document.createElement('a');
        a.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv' }));
        a.download = `bugs-${new Date().toISOString().slice(0, 10)}.csv`;
        a.click();
        URL.revokeObjectURL(a.href);
        notify('Export fertig', { type: 'success' });
      })
      .catch(() => notify('Export fehlgeschlagen', { type: 'error' }));
  };

  return (
    <Box sx={{ maxWidth: '100%', overflowX: 'hidden' }}>
      <Box sx={{ mb: 2 }}>
        <Typography variant="h5" fontWeight={600}>Issues</Typography>
        <Typography variant="body2" color="text.secondary">
          Admin Dashboard – {counts?.total ?? 0} Bugs
        </Typography>
      </Box>
      <IssuesToolbar
        counts={counts}
        statusFilter={statusFilter}
        onStatusFilter={setStatusFilter}
        search={search}
        onSearch={setSearch}
        componentFilter={componentFilter}
        onComponentFilter={setComponentFilter}
        dateFrom={dateFrom}
        dateTo={dateTo}
        onDateFrom={setDateFrom}
        onDateTo={setDateTo}
        onExport={handleExport}
        onRefresh={refresh}
      />
      <List
        key={JSON.stringify(filter)}
        title=""
        resource="issues"
        sort={{ field: 'createdAt', order: 'DESC' }}
        filter={Object.keys(filter).length ? filter : undefined}
        filterDefaultValues={filter}
        disableSyncWithLocation={false}
        perPage={25}
        actions={false}
      >
        <IssuesTable />
      </List>
    </Box>
  );
}
