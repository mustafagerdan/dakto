FROM nginx:1.27-alpine
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY index.html sw.js manifest.webmanifest dakto-logo.svg /usr/share/nginx/html/
COPY icons /usr/share/nginx/html/icons
COPY fonts /usr/share/nginx/html/fonts
