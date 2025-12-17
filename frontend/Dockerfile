FROM node:20-alpine

WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .

EXPOSE 5173

# Vite requires --host to expose the server to the network
CMD ["npm", "run", "dev", "--", "--host"]
