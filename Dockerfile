FROM node:20-alpine AS build
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci
COPY . .
ENV VITE_API_BASE_URL=
RUN npm run build

FROM nginx:1.27-alpine
RUN apk add --no-cache gettext \
    && mkdir -p /tmp /var/cache/nginx /var/log/nginx \
    && chown -R nginx:nginx /tmp /var/cache/nginx /var/log/nginx /etc/nginx /usr/share/nginx/html
COPY nginx.conf.template /etc/nginx/nginx.conf.template
COPY docker-entrypoint.sh /docker-entrypoint.sh
RUN chmod +x /docker-entrypoint.sh
COPY --from=build /app/dist /usr/share/nginx/html
USER nginx
EXPOSE 8080
ENTRYPOINT ["/docker-entrypoint.sh"]
