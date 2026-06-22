#!/bin/sh
set -eu

export API_UPSTREAM="${API_UPSTREAM:-auth-api:8080}"
envsubst '${API_UPSTREAM}' < /etc/nginx/nginx.conf.template > /tmp/nginx.conf
exec nginx -c /tmp/nginx.conf -g 'daemon off;'
