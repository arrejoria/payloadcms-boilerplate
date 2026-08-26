FROM node:24-alpine AS builder

WORKDIR /app

ENV COREPACK_HOME=/corepack
ENV COREPACK_ENABLE_DOWNLOAD_PROMPT=0
# Without a TTY, pnpm's automatic pre-script dependency status check can't ask for
# interactive confirmation before touching node_modules and aborts instead — CI=true
# tells it to skip that prompt, which is what pnpm's own error message recommends.
ENV CI=true

COPY application/package.json application/pnpm-workspace.yaml application/pnpm-lock.yaml ./

RUN corepack enable && \
    corepack install -g pnpm@11.21.0 && \
    pnpm install --frozen-lockfile

COPY application/ .

ARG NEXT_PUBLIC_GTM_ID
ENV NEXT_PUBLIC_GTM_ID=$NEXT_PUBLIC_GTM_ID

ARG NEXT_PUBLIC_SERVER_URL
ENV NEXT_PUBLIC_SERVER_URL=$NEXT_PUBLIC_SERVER_URL

RUN mkdir -p media && pnpm build

FROM builder AS tooling

RUN addgroup --system --gid 1001 nodejs && \
    adduser --system --uid 1001 nextjs && \
    chown -R nextjs:nodejs /app/media /corepack

USER nextjs

CMD ["pnpm"]

FROM node:24-alpine AS runner

ENV NODE_ENV=production
ENV HOSTNAME=0.0.0.0

RUN addgroup --system --gid 1001 nodejs && \
    adduser --system --uid 1001 nextjs

WORKDIR /app

COPY --from=builder --chown=nextjs:nodejs /app/public ./public
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static
COPY --from=builder --chown=nextjs:nodejs /app/media ./media

USER nextjs

EXPOSE 3000

CMD ["node", "server.js"]
