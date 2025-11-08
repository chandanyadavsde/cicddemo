FROM node:22-alpine
WORKDIR /app
# Set environment to production
ENV NODE_ENV=production
COPY package*.json ./
RUN npm install --production
COPY . .
EXPOSE 4000
CMD ["node", "index.js"]