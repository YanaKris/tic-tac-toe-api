import { Module } from '@nestjs/common';
import { DatasourceModule } from './modules/datasource/datasource.module';
import { DomainModule } from './modules/domain/domain.module';
import { WebModule } from './modules/web/web.module';

@Module({
  imports: [DomainModule, DatasourceModule, WebModule],
  controllers: [],
  providers: [],
})
export class AppModule {}
