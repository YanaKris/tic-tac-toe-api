import { Game } from '../model/game.model';

export const GAME_REPOSITORY_PORT = 'GAME_REPOSITORY_PORT';

export interface GameRepositoryPort {
  save(game: Game): void;
  findById(id: string): Game | null;
  findAll(): Game[];
}
