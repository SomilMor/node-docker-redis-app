#stage-1 build

FROM node:18 As builder

WORKDIR /app

COPY . .

#stage-2 prod

FROM node:18-slim

WORKDIR /app

COPY --from=builder /app .

EXPOSE 5000

CMD ["node", "app.js"]