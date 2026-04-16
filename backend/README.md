```bash 
"controller","db","routes","repository","utilities","service" | ForEach-Object { mkdir $_ }

# Migration in Mac without Deleting
bunx prisma init
bunx prisma migrate dev --name 1
bunx prisma migrate deploy 1
bunx prisma generate
Remove-Item -Recurse -Force backend\.git

# Migration in Mac without Deleting
bunx dotenv-cli -e .env.development prisma migrate dev --name 1
bunx dotenv-cli -e .env.development -- bunx prisma migrate deploy 1
bunx dotenv-cli -e .env.development -- bunx prisma generate
 
# Migration in Mac without Deleting Production
 
bunx dotenv -e .env.production prisma migrate dev --name 1
bunx dotenv -e .env.production -- bunx prisma generate  
bunx dotenv -e .env.production -- bunx prisma migrate deploy 1
 
nest g module user

git add .; git commit -m "April 16: base completed"; git push 
nest g mo app/user; nest g co app/user --no-spec; nest g s app/user --no-spec
 
bun run production 
bun run developement 
 
http://localhost:5019

docker run -d --name redis -p 6379:6379 redis:latest
docker compose up -d
docker compose logs -f