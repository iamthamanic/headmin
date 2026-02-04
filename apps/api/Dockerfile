FROM node:20-alpine
WORKDIR /app

COPY package.json pnpm-workspace.yaml tsconfig.base.json tsconfig.json ./
COPY packages ./packages
COPY apps/api ./apps/api

RUN npm install -g pnpm
RUN pnpm install --frozen-lockfile || pnpm install
RUN pnpm -C apps/api build

CMD ["node", "apps/api/dist/index.js"]
