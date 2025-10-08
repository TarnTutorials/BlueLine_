tar -cvzf - --no-xattrs --exclude=".DS_Store" \
    nginx-up.sh \
    docker-compose-certbot.yml \
    docker-compose.yml \
    docker \
    | ssh blueline '
        mkdir -p blueline
        tar -xvzf - --touch -C blueline
        cd blueline
        sudo cp docker/nginx/options-ssl-nginx.conf docker/nginx/ssl-dhparams.pem /etc/letsencrypt/
        chmod u+x nginx-up.sh
        ./nginx-up.sh
    '