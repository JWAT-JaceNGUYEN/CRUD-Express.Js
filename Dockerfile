FROM node:20-alpine
WORKDIR /app
COPY package.json package-lock.json* ./

RUN npm install

COPY server.js .
COPY src ./src
COPY index.html .

EXPOSE 3000
CMD ["npm", "start"]
