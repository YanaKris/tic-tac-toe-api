import { Injectable } from '@nestjs/common';
import { Game } from '../../domain/model/game.model';
import { GameRepositoryPort } from '../../domain/port/game.repository.port';
import { InMemoryGameStorage } from '../storage/in-memory-game.storage';
import { GameDatasourceMapper } from '../mapper/game-datasource.mapper';

@Injectable()
export class GameRepository implements GameRepositoryPort {
  constructor(private readonly storage: InMemoryGameStorage) {}

  save(game: Game): void {
    const entity = GameDatasourceMapper.toEntity(game);
    this.storage.save(entity);
  }

  findById(id: string): Game | null {
    const entity = this.storage.findById(id);
    return entity ? GameDatasourceMapper.toDomain(entity) : null;
  }

  findAll(): Game[] {
    const entities = this.storage.findAll();
    return entities.map((entity) => GameDatasourceMapper.toDomain(entity));
  }
}
