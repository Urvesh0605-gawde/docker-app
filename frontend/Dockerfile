FROM node:16-alpine

# Set working directory
WORKDIR /app

# Set backend URL (use service name from docker-compose)
ENV BACKEND_URL=http://backend:8000

# Copy package.json first to leverage Docker cache
COPY package*.json ./

RUN npm install

# Copy the rest of the frontend code
COPY . .

EXPOSE 3000

# Start the frontend app
CMD ["npm", "start"]
