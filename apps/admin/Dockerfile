FROM node:20-alpine
WORKDIR /app

COPY package.json pnpm-workspace.yaml tsconfig.base.json tsconfig.json ./
COPY packages ./packages
COPY apps/admin ./apps/admin

RUN npm install -g pnpm
RUN pnpm install --frozen-lockfile || pnpm install
RUN pnpm -C apps/admin build

CMD ["node", "apps/admin/.next/standalone/server.js"]
