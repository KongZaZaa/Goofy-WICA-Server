# Build time

FROM node:22 AS builder

ARG BUILD_TAG=DEV BUILD
ARG BUILD_HASH=0000000000

WORKDIR /build
COPY . . 

RUN npm ci
RUN BUILD_TAG="$BUILD_TAG" BUILD_HASH="$BUILD_HASH" npm run build


# Runtime

FROM nginx

COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=builder /build/dist/Wica-Website/browser /usr/share/nginx/html

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]