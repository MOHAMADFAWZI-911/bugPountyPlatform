FROM node:18-alpine
WORKDIR /usr/src/app
COPY package.json package-lock.json ./
RUN npm install --legacy-peer-deps --no-audit --progress=false
COPY . .
EXPOSE 3000
CMD ["npm", "start"]
