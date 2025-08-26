import { Module } from '@nestjs/common';
import { GameRepository } from './repository/game.repository';
import { InMemoryGameStorage } from './storage/in-memory-game.storage';
import { GameDatasourceMapper } from './mapper/game-datasource.mapper';
import { GAME_REPOSITORY_PORT } from '../domain/port/game.repository.port';

@Module({
  providers: [
    GameRepository,
    InMemoryGameStorage,
    GameDatasourceMapper,
    {
      provide: GAME_REPOSITORY_PORT,
      useClass: GameRepository,
    },
  ],
  exports: [GameRepository, GAME_REPOSITORY_PORT],
})
export class DatasourceModule {}
