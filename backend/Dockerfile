# 1. Use a lightweight Node.js image
FROM node:24

# 2. Create app directory
WORKDIR /usr/src/app

# 3. Copy package files and install dependencies
# We do this before copying the code to take advantage of Docker's cache
COPY package*.json ./
RUN npm install

# 4. Copy the rest of the application code
COPY . .

ENV PORT=9000

# 5. Expose the port the app runs on
EXPOSE 9000

# 6. Command to run the app
CMD ["node", "src/index.js"]