import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UsersModule } from './users/users.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AuthModule } from './auth/auth.module';
import { ProjectsModule } from './projects/projects.module';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'postgres',
      url: 'postgresql://postgres:vaibhav123@db.ygeaxoxbghkquqhvuqsn.supabase.co:5432/postgres', // Use environment variable
      ssl: {
        rejectUnauthorized: false, // required for Supabase
      },
      autoLoadEntities: true,
      synchronize: true, // ❗ disable in production
    }),
    UsersModule,
    AuthModule,
    ProjectsModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
