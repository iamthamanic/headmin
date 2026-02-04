import { DataProvider } from 'react-admin';

const getApiBase = () => (typeof window !== 'undefined' ? '/api' : (process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000'));
const TOKEN_KEY = 'headmin_token';

const resourceMap: Record<string, string> = {
  projects: '/projects',
  forms: '/forms',
  issues: '/issues',
  automations: '/automations',
  cmsConnections: '/cms/connections',
  cmsMappings: '/cms/mappings',
  integrationTemplates: '/integrations/templates',
  integrationTags: '/integrations/tags',
  tagReleases: '/integrations/releases'
};

function getToken() {
  if (typeof window === 'undefined') {
    return null;
  }
  return window.localStorage.getItem(TOKEN_KEY);
}

async function http(path: string, options: RequestInit = {}) {
  const token = getToken();
  const headers: Record<string, string> = {
    'content-type': 'application/json',
    ...(options.headers as Record<string, string> | undefined)
  };

  if (token) {
    headers['authorization'] = `Bearer ${token}`;
  }

  const res = await fetch(`${getApiBase()}${path}`, {
    ...options,
    headers
  });

  const text = await res.text();
  const json = text ? JSON.parse(text) : null;

  if (!res.ok) {
    throw new Error(json?.error || 'Request failed');
  }

  return json;
}

function resolveResource(resource: string) {
  return resourceMap[resource] || `/${resource}`;
}

function buildQuery(params: { filter?: Record<string, unknown>; sort?: { field: string; order: string }; pagination?: { page: number; perPage: number } }): string {
  const q = new URLSearchParams();
  if (params.filter) {
    Object.entries(params.filter).forEach(([k, v]) => {
      if (v !== undefined && v !== null && v !== '') q.set(k, String(v));
    });
  }
  if (params.sort?.field) {
    q.set('_sort', params.sort.field);
    q.set('_order', params.sort.order === 'ASC' ? 'asc' : 'desc');
  }
  if (params.pagination) {
    const start = (params.pagination.page - 1) * params.pagination.perPage;
    q.set('_start', String(start));
    q.set('_end', String(start + params.pagination.perPage));
  }
  const s = q.toString();
  return s ? `?${s}` : '';
}

export const dataProvider: DataProvider = {
  async getList(resource, params) {
    const base = resolveResource(resource);
    const path = resource === 'issues' ? base + buildQuery(params) : base;
    const data = await http(path);
    const items = data?.data || [];
    const total = data?.total ?? items.length;
    return { data: items, total, counts: data?.counts };
  },

  async getOne(resource, params) {
    const data = await http(`${resolveResource(resource)}/${params.id}`);
    return { data: data?.data || data };
  },

  async getMany(resource, params) {
    const data = await http(resolveResource(resource));
    const items = data?.data || [];
    return { data: items.filter((item: any) => params.ids.includes(item.id)) };
  },

  async getManyReference(resource, params) {
    const data = await http(resolveResource(resource));
    const items = data?.data || [];
    return { data: items, total: data?.total ?? items.length };
  },

  async create(resource, params) {
    const data = await http(resolveResource(resource), {
      method: 'POST',
      body: JSON.stringify(params.data)
    });
    return { data: data?.data || data };
  },

    async update(resource, params) {
      const data = await http(`${resolveResource(resource)}/${params.id}`, {
        method: 'PUT',
        body: JSON.stringify(params.data)
      });
      return { data: data?.data || data };
    },

    async updateMany(resource, params) {
      return { data: params.ids };
    },

    async delete(resource, params) {
      const data = await http(`${resolveResource(resource)}/${params.id}`, {
        method: 'DELETE'
      });
      return { data: data?.data || data };
    },

    async deleteMany(resource, params) {
      return { data: params.ids };
    }
  };
