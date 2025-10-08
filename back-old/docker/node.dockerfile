# Fetching the minified node image on apline linux
FROM node:slim

# Environment args w/ defaults.
ARG UID=1002
ARG GID=1002
ARG USER=blueline

# The `node` user is built in the Node image. But we want to use a different one.
# Create the non-root user to use.
RUN groupadd -g ${GID} ${USER}
RUN useradd -lm -u ${UID} -g ${GID} ${USER}

# Set the working dir and permissions for created user.
WORKDIR /blueline-back
RUN chown ${USER}:${USER} -R .
USER ${USER}

# Defaults to production, docker-compose overrides this to development on build and run.
ARG NODE_ENV=production
ENV NODE_ENV $NODE_ENV

# Install dependencies first, as they change less often than code.
# COPY package.json package-lock.json* ./
COPY package.json package-lock.json ./
RUN npm ci && npm cache clean --force

# Copying all the files in our project -- commented out if using a shared volume.
# COPY ./build ./build

# Copy over the .env file for seeding and other node programs that need it.
COPY .env .env

# Starting our application
CMD [ "node", "build/bin/server.js" ]
# `npm start` is nice - configurable via package.json, but also adds an extra process.
# CMD [ "npm", "run", "dev" ]

# Exposing server port
EXPOSE 3333