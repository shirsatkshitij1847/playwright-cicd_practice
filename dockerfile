
# Use the official Playwright image for Ubuntu Jammy + Node + Browsers
# Pick the tag that matches your Playwright version, e.g., v1.48.x
FROM mcr.microsoft.com/playwright:v1.48.0-jammy

# Set working directory
WORKDIR /app

# Install app dependencies first (better layer caching)
COPY package*.json ./
RUN npm ci

# Copy the rest of your project (tests, config, code)
COPY . .

# Optional: set CI mode so Playwright runs headless and is verbose in CI environments
ENV CI=true

# Default command: run tests
# Adjust this to your script in package.json (e.g., "test:e2e")
