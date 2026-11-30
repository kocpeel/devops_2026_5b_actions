# Lekcja 12: wersja multi-stage (zoptymalizowana)
# Etap 1 (builder) - pelny node:20, Vite buduje statyczne pliki do dist/
# Etap 2 (runner)  - nginx:alpine serwujacy tylko zbudowane dist/
#                    (zaden node_modules ani kompilator nie trafia do finalnego obrazu)

FROM node:20 AS builder
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .

# VITE_API_URL musi byc dostepna w PROCESIE BUDOWANIA (Vite "wypieka" ja do plikow w dist/),
# dlatego ARG+ENV sa w etapie builder, a nie w runnerze - nginx dostaje gotowe dist/.
ARG VITE_API_URL=http://localhost:3000
ENV VITE_API_URL=$VITE_API_URL

RUN npm run build

FROM nginx:alpine AS runner
COPY --from=builder /app/dist /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
