import { Game } from '../../domain/model/game.model';
import { GameEntity } from '../model/game.entity';

export class GameDatasourceMapper {
  static toEntity(domainGame: Game): GameEntity {
    return new GameEntity(
      domainGame.uuid,
      domainGame.board,
      domainGame.status,
      domainGame.currentPlayer,
    );
  }

  static toDomain(entity: GameEntity): Game {
    return new Game(
      entity.uuid,
      entity.board,
      entity.status,
      entity.currentPlayer,
    );
  }
}
