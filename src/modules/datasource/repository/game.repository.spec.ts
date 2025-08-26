import { Test } from '@nestjs/testing';
import { GameRepository } from './game.repository';
import { InMemoryGameStorage } from '../storage/in-memory-game.storage';
import { GameDatasourceMapper } from '../mapper/game-datasource.mapper';
import { Game } from '../../domain/model/game.model';

describe('GameRepository', () => {
  let repository: GameRepository;
  let storage: InMemoryGameStorage;

  beforeEach(async () => {
    const moduleRef = await Test.createTestingModule({
      providers: [GameRepository, InMemoryGameStorage, GameDatasourceMapper],
    }).compile();

    repository = moduleRef.get<GameRepository>(GameRepository);
    storage = moduleRef.get<InMemoryGameStorage>(InMemoryGameStorage);
  });

  const mockGame = new Game(
    'game-123',
    [
      [1, 0, 2],
      [0, 1, 2],
      [0, 0, 1],
    ],
    'X',
  );

  describe('save', () => {
    it('должен сохранить игру в хранилище', () => {
      repository.save(mockGame);

      const entity = storage.findById('game-123');
      expect(entity).toBeDefined();
      expect(entity?.uuid).toBe('game-123');
    });
  });

  describe('findById', () => {
    it('должен вернуть null, если игра не найдена', () => {
      const result = repository.findById('unknown');
      expect(result).toBeNull();
    });

    it('должен вернуть доменную модель, если игра найдена', () => {
      repository.save(mockGame);

      const result = repository.findById('game-123');

      expect(result).toBeInstanceOf(Game);
      expect(result?.uuid).toBe('game-123');
      expect(result?.board[0][0]).toBe(1);
      expect(result?.board[1][0]).toBe(0);
      expect(result?.board[1][2]).toBe(2);
    });
  });
});
