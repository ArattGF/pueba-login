import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

    app.enableCors({
    origin: 'http://localhost:3000', // Your Vue app's URL. For production, add your live domain.
    methods: 'POST',
    allowedHeaders: 'Content-Type, Authorization',
    credentials: true, // Important if your requests include cookies or auth headers
  });

  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
