FROM --platform=linux/amd64 node:18 AS builder
WORKDIR /app
COPY . .

# RUN GIT_TAG=$(git describe --tags || echo "1.0.0") && echo "VITE_APP_GIT_VERSION=$GIT_TAG" > .env
# ENV VITE_APP_GIT_VERSION=$GIT_TAG
RUN GIT_TAG=$(git describe --tags --abbrev=0 || echo "1.0.0") && \
    if grep -q "VITE_APP_GIT_VERSION" .env; then \
        sed -i "s/^VITE_APP_GIT_VERSION=.*/VITE_APP_GIT_VERSION=$GIT_TAG/" .env; \
    else \
        echo "VITE_APP_GIT_VERSION=$GIT_TAG" >> .env; \
    fi

RUN npm install && npm run build

FROM --platform=linux/amd64 nginx:1.23.3-alpine AS final
WORKDIR /usr/share/nginx/html
RUN rm -rf ./*
COPY nginx.conf /etc/nginx/nginx.conf
COPY --from=builder /app/dist .
ENTRYPOINT ["nginx", "-g", "daemon off;"]