import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const serverPort = process.env.PORT || 3000;
  const app = await NestFactory.create(AppModule, { logger: ['error', 'warn'] });
  await app.listen(serverPort).then(() => console.log("Server is running on port " + serverPort + " 🚀"))
}
bootstrap();
