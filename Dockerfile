FROM node:22-slim AS assets
WORKDIR /app
COPY package.json package-lock.json .npmrc ./
RUN npm ci
COPY vite.config.ts tsconfig.json ./
COPY resources ./resources
COPY public ./public
RUN npm run build

FROM rust:1.100-slim-bookworm AS server
WORKDIR /app
RUN apt-get update && apt-get install -y --no-install-recommends build-essential cmake pkg-config perl
COPY Cargo.toml Cargo.lock build.rs ./
COPY database ./database
COPY src ./src
RUN cargo build --release --locked

FROM debian:bookworm-slim
WORKDIR /app
RUN apt-get update && apt-get install -y --no-install-recommends ca-certificates && rm -rf /var/lib/apt/lists/*
COPY --from=server /app/target/release/jadi-tahu ./jadi-tahu
COPY --from=assets /app/public ./public
COPY resources/views ./resources/views
COPY lang ./lang
RUN mkdir -p storage/logs
ENV APP_ENV=production APP_DEBUG=false SERVER_HOST=0.0.0.0
# Vercel passes the port to listen on in PORT.
CMD ["sh", "-c", "SERVER_PORT=${PORT:-80} exec ./jadi-tahu"]
