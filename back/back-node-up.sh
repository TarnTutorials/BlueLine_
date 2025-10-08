echo "Deploying..."

# Specifically only restart the node-back.
DOCKER_CMD="docker-compose -f docker-compose.yml up -d --no-deps --build --remove-orphans node-back"

# Time the command and send results to log and stderr.
{ TIME="Deployed in %E secs." time $DOCKER_CMD > docker-compose.log ; } 2> >(tee -a docker-compose.log)
