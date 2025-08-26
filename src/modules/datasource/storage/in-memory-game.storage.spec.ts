import { InMemoryGameStorage } from './in-memory-game.storage';
import { GameEntity } from '../model/game.entity';

describe('InMemoryGameStorage', () => {
  let storage: InMemoryGameStorage;

  beforeEach(() => {
    storage = new InMemoryGameStorage();
  });

  const mockEntity: GameEntity = {
    uuid: 'game-123',
    board: [
      [0, 0, 0],
      [0, 0, 0],
      [0, 0, 0],
    ],
    status: 'active',
    currentPlayer: 1,
  };

  describe('save', () => {
    it('должен сохранить игру', () => {
      const result = storage.save(mockEntity);
      expect(result).toBe(true);

      const stored = storage.findById('game-123');
      expect(stored).toEqual(mockEntity);
    });

    it('должен отклонить игру без ID', () => {
      const invalid = { ...mockEntity, uuid: '' };
      const result = storage.save(invalid);
      expect(result).toBe(false);
    });
  });

  describe('findById', () => {
    it('должен вернуть null, если не найдено', () => {
      const result = storage.findById('unknown');
      expect(result).toBeUndefined();
    });

    it('должен вернуть копию объекта (защита от мутаций)', () => {
      storage.save(mockEntity);
      const game = storage.findById('game-123');
      game!.board[0][0] = 1;

      const check = storage.findById('game-123');
      expect(check!.board[0][0]).toBe(0);
      expect(check!.currentPlayer).toBe(1);
    });
  });

  describe('delete', () => {
    it('должен удалить игру', () => {
      storage.save(mockEntity);
      const before = storage.findById('game-123');
      expect(before).not.toBeNull();

      const result = storage.delete('game-123');
      expect(result).toBe(true);
      expect(storage.findById('game-123')).toBeUndefined();
    });
  });
});
