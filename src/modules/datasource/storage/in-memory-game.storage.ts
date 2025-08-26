import { Injectable } from '@nestjs/common';
import { GameEntity } from '../model/game.entity';

@Injectable()
export class InMemoryGameStorage {
  private games = new Map<string, GameEntity>();

  save(game: GameEntity): boolean {
    if (game.uuid === '' || !game.uuid) {
      return false;
    }
    try {
      this.games.set(game.uuid, game);
      return true;
    } catch (error) {
      console.error(error);
    }
    return false;
  }

  findById(uuid: string): GameEntity | undefined {
    const game = this.games.get(uuid);
    if (!game) return undefined;

    return new GameEntity(
      game.uuid,
      game.board.map((row) => [...row]),
      game.status,
      game.currentPlayer,
    );
  }

  findAll(): GameEntity[] {
    return Array.from(this.games.values()).map(
      (game) =>
        new GameEntity(
          game.uuid,
          game.board.map((row) => [...row]),
          game.status,
          game.currentPlayer,
        ),
    );
  }

  delete(uuid: string): boolean {
    try {
      this.games.delete(uuid);

      return true;
    } catch (error) {
      console.error(error);
    }

    return false;
  }
}
