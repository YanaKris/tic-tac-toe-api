// src/modules/web/web.module.ts
import { Module } from '@nestjs/common';
import { GameController } from './controller/game.controller';
import { GameWebMapper } from './mapper/game-web.mapper';
import { DomainModule } from '../domain/domain.module';

@Module({
  imports: [DomainModule],
  controllers: [GameController],
  providers: [GameWebMapper],
  exports: [],
})
export class WebModule {}
