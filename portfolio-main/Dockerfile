FROM node:18-alpine

WORKDIR /app

COPY package*.json ./

RUN npm install --legacy-peer-deps

COPY . .

# Set API URL for runtime client queries
ENV REACT_APP_API_URL=http://localhost:5000/api

EXPOSE 3000

CMD ["npm", "start"]
