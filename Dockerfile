# Use the official Playwright image with Node.js 
# Ensure the version matches your package.json playwright version
FROM mcr.microsoft.com/playwright:v1.58.2-noble

# Set the working directory
WORKDIR /app

# Copy package files and install dependencies
COPY package*.json ./
RUN npm ci

# Copy the rest of your source code (including playwright.config.ts and tests)
COPY . .

# Optional: Build TypeScript if you have a separate build step
# RUN npm run build

# Default command to run tests
CMD ["npx", "playwright", "test"]