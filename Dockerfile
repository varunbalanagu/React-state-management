FROM node:20-alpine AS build

WORKDIR /app

COPY redux-version/package*.json ./redux-version/
RUN cd redux-version && npm install

COPY redux-version ./redux-version
RUN cd redux-version && npm run build

FROM nginx:1.27-alpine AS runtime

COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/redux-version/dist /usr/share/nginx/html

EXPOSE 80

HEALTHCHECK --interval=10s --timeout=3s --start-period=10s --retries=12 \
  CMD wget -qO- http://127.0.0.1/ >/dev/null 2>&1 || exit 1

CMD ["nginx", "-g", "daemon off;"]
