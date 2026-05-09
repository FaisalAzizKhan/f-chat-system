```bash 
"controller","db","routes","repository","utilities","service" | ForEach-Object { mkdir $_ }

# Migration in without Deleting
bunx prisma init
bunx prisma generate
bunx prisma migrate deploy 1
bunx prisma migrate dev --name user_updated
 
nest g module user

git add .; git commit -m "feat(report-insights): wire AI-generated insights end-to-end with loading skeletons and remove hardcoded/fallback band values and align report score sources" ; git push 
nest g mo app/user; nest g co app/user --no-spec; nest g s app/user --no-spec
 
bun run production 
bun run developement 
 
http://localhost:5000

docker-compose --env-file .env down && 
docker-compose --env-file .env up -d --build && docker-compose --env-file .env logs -f backend

docker-compose down && 
docker-compose up -d --build && 
docker-compose logs -f backend
docker-compose logs -f frontend

docker-compose build --no-cache && docker compose up -d

 