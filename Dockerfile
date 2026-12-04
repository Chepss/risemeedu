FROM nginx:alpine
RUN printf '%s\n' '<!doctype html>' '<html lang="tr">' '<meta charset="utf-8">' '<meta name="viewport" content="width=device-width, initial-scale=1">' '<title>RiseMeEdu</title>' '<h1>RiseMeEdu</h1>' '<p>Kurulum hazırlanıyor.</p>' '</html>' > /usr/share/nginx/html/index.html
EXPOSE 80
