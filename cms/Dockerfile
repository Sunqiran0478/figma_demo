FROM node:24-bookworm
WORKDIR /app
ENV STRAPI_TELEMETRY_DISABLED=true
COPY package.json package-lock.json ./
RUN npm ci --no-audit --no-fund
COPY . .
RUN mkdir -p public/uploads && npm run build && chown node:node /app && command -v setpriv
ENV NODE_ENV=production HOST=0.0.0.0
EXPOSE 1337
CMD ["sh","/app/start-railway.sh"]
