# docker exec -it node-back bash -c "npm run typeorm:build migration:run"
docker exec node-back npm run typeorm:prod migration:run