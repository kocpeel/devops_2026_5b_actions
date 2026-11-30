# Lekcja 12: wersja multi-stage (zoptymalizowana)
# Etap 1 (builder) - pelny obraz node:20, instaluje TYLKO zaleznosci produkcyjne
# Etap 2 (runner)  - lekki node:20-alpine, tylko potrzebne pliki, uruchamiany jako non-root

FROM node:20 AS builder
WORKDIR /app
COPY package*.json ./
RUN npm install --omit=dev

FROM node:20-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production
COPY --from=builder /app/node_modules ./node_modules
COPY package*.json ./
COPY server.js ./
USER node
EXPOSE 3000
CMD ["node", "server.js"]

# TODO (lekcja 17): dodajcie HEALTHCHECK odpytujacy endpoint /health
