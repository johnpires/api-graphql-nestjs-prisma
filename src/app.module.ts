import { Module } from '@nestjs/common';
import { GraphQLModule } from '@nestjs/graphql';
import { ApolloDriver, ApolloDriverConfig } from '@nestjs/apollo';
import { ConfigModule } from '@nestjs/config';
import { join } from 'path';
import { PrismaModule } from './prisma/prisma.module';
import { UsersModule } from './users/users.module';
import { PostsModule } from './posts/posts.module';
import { CommentsModule } from './comments/comments.module';
import { AuthModule } from './auth/auth.module';
import { DataloaderModule } from './dataloader/dataloader.module';
import { PubSubModule } from './common/pubsub/pubsub.module';
import { UploadModule } from './common/upload/upload.module';
import { DataloaderService } from './dataloader/dataloader.service';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    GraphQLModule.forRootAsync<ApolloDriverConfig>({
      driver: ApolloDriver,
      inject: [DataloaderService],
      useFactory: (dataloaderService: DataloaderService) => ({
        autoSchemaFile: join(process.cwd(), 'src/schema.gql'),
        sortSchema: true,
        playground: process.env.NODE_ENV !== 'production',
        introspection: process.env.NODE_ENV !== 'production',
        subscriptions: {
          'graphql-ws': {
            onConnect: (context: any) => {
              // Autenticação WebSocket implementada no auth.module
              return { connectionParams: context.connectionParams };
            },
          },
        },
        context: ({ req, extra }: any) => ({
          req,
          extra,
          loaders: dataloaderService.createLoaders(),
        }),
        formatError: (error) => {
          if (process.env.NODE_ENV === 'production') {
            return {
              message: error.message,
              extensions: { code: error.extensions?.code },
            };
          }
          return error;
        },
      }),
    }),
    PrismaModule,
    DataloaderModule,
    PubSubModule,
    UploadModule,
    AuthModule,
    UsersModule,
    PostsModule,
    CommentsModule,
  ],
})
export class AppModule {}
