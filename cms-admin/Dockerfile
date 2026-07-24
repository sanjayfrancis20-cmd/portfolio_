FROM node:18-alpine

WORKDIR /app

COPY package*.json ./

RUN npm install

COPY . .

# Set dynamic API URL env variable for client-side fetches
ENV NEXT_PUBLIC_API_URL=http://localhost:5000/api

RUN npm run build

EXPOSE 3001

# Starts next.js on port 3001 (defined in scripts)
CMD ["npm", "start"]
