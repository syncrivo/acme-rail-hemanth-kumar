#!/bin/sh

echo "============================================================"
echo "Frontend application is starting up!"
echo "Nginx running on container port: 80"
echo "Mapped to host port: 3000"
echo "Access the app at: http://localhost:3000"
echo "============================================================"

# Start nginx
exec nginx -g "daemon off;"