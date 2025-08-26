import { Game } from '../../domain/model/game.model';
import { GameWebInterface } from './game-web.interface';

export class GameWebMapper {
  static toResponse(game: Game): GameWebInterface {
    return {
      uuid: game.uuid,
      board: game.board,
      status: game.status,
      currentPlayer: game.currentPlayer,
    };
  }
}
