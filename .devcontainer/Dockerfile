FROM mcr.microsoft.com/devcontainers/javascript-node:latest
RUN apt-get update
RUN apt-get install --yes acl
RUN rm --force --recursive /var/lib/apt/lists/*
RUN useradd --create-home --shell /bin/bash agent
USER agent
