import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { Logger } from '@nestjs/common';
import { connectToPostgreSQL } from './database/supabase/supabase.connection';

const logger = new Logger('Bootstrap');


async function bootstrap() {
  const port = Bun.env.PORT ?? 3000;

  const app = await NestFactory.create(AppModule);

  await app.listen(port);

  logger.log(`🚀 Server running successfully on port ${port}`)
  logger.log(`🌍 URL: http://localhost:${port}`);

  await connectToPostgreSQL()
    .then(() => logger.log(logInfo.success))
    .catch((error) => {
      logger.error(logInfo.error, error?.stack);
      throw error;
    });
}

bootstrap();