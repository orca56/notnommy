import { NestFactory } from '@nestjs/core';
import { NestExpressApplication } from '@nestjs/platform-express';
import { join } from 'node:path';
import { AppModule } from './app.module';

async function bootstrap() {
  // const app = await NestFactory.create(AppModule);
  // Pass the NestExpressApplication generic type here
  const app = await NestFactory.create<NestExpressApplication>(AppModule);

  // Set directory where your views/templates are stored
  app.setBaseViewsDir(join(__dirname, '..', 'views'));

  // Define your template engine ('ejs', 'hbs', 'pug', etc.)
  app.setViewEngine('pug');

  // await app.listen(3000);
  await app.listen(process.env.PORT ?? 3000);

}
bootstrap();
