# The key to making this work is to NOT delete the build directory on the server.
# Rather, delete the contents of the build to assure clean deployment.
remoteTransfer='
    mkdir -p blueline/back/docker/mariadb
    mkdir -p blueline/back/docker/mysql
    && cd blueline/back
    && (rm -r build/* || echo "No build folder!")
    && tar -xvzf - -C .
    && mv .env.prod .env
    && chmod -R g+w build
    && chmod u+x back-node.sh
    && chmod u+x back-node-down.sh
    && chmod u+x back-node-up.sh
    && chmod u+x back-migrate.sh
    && chmod u+x back-mysql.sh
    && chmod u+x back-up.sh
'

# If you need to recreate the container, (eg. changes to package.json), then you can force rebuild.
if [ "$1" = "rebuild" ]; then
    remoteTransfer="$remoteTransfer
        && ./back-node-down.sh
        && ./back-node-up.sh
    "
else
    remoteTransfer="$remoteTransfer
        && docker restart node-back
    "
fi

cd back && npm run build && tar -cvzf - --no-xattrs --exclude=".DS_Store" \
    back-node.sh \
    back-node-down.sh \
    back-node-up.sh \
    back-migrate.sh \
    back-mysql.sh \
    back-up.sh \
    docker-compose.yml \
    .env.prod \
    docker \
    package.json \
    package-lock.json \
    build \
    | ssh blueline $remoteTransfer
