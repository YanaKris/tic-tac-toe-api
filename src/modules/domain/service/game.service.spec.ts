// game.service.test.ts
import { GameService } from './game.service';
import { GameRepositoryPort } from '../port/game.repository.port';
import { Game } from '../model/game.model';
import { CellValue } from '../model/board.model';

describe('GameService', () => {
  let gameRepositoryPort: jest.Mocked<GameRepositoryPort>;
  let gameService: GameService;

  beforeEach(() => {
    gameRepositoryPort = {
      save: jest.fn(),
    } as unknown as jest.Mocked<GameRepositoryPort>;

    gameService = new GameService(gameRepositoryPort);
  });
  const createGame = (board: CellValue[][]): Game => ({
    uuid: 'test-id',
    board,
    status: 'active',
    currentPlayer: 1,
  });

  describe('createGame', () => {
    beforeEach(() => {
      gameRepositoryPort.save.mockClear();
    });

    it('should create a new game with a UUID and empty 3x3 board, and save it', async () => {
      // Act
      const game = await gameService.createGame();
      expect(game.uuid).toBeDefined();
      expect(typeof game.uuid).toBe('string');
      expect(game.uuid).toHaveLength(36);

      expect(game.board).toEqual([
        [0, 0, 0],
        [0, 0, 0],
        [0, 0, 0],
      ]);

      // eslint-disable-next-line @typescript-eslint/unbound-method
      expect(gameRepositoryPort.save).toHaveBeenCalledWith(game);
      // eslint-disable-next-line @typescript-eslint/unbound-method
      expect(gameRepositoryPort.save).toHaveBeenCalledTimes(1);
    });

    it('should generate a valid UUID v4', async () => {
      const game = await gameService.createGame();

      const uuidRegex =
        /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
      expect(game.uuid).toMatch(uuidRegex);
    });
  });

  describe('validateGameBoard', () => {
    it('should return true for a valid move', () => {
      const original = createGame([
        [1, 0, 0],
        [0, 2, 0],
        [0, 0, 0],
      ]);
      const updated = createGame([
        [1, 0, 0],
        [0, 2, 0],
        [0, 1, 0],
      ]);

      expect(gameService.validateGameBoard(original, updated)).toBe(true);
    });

    it('should return false if move overwrites existing one', () => {
      const original = createGame([
        [1, 0, 0],
        [0, 2, 0],
        [0, 0, 0],
      ]);
      const updated = createGame([
        [2, 0, 0], // overwrites player move
        [0, 2, 0],
        [0, 0, 0],
      ]);

      expect(gameService.validateGameBoard(original, updated)).toBe(false);
    });
  });

  describe('getAvailableMoves', () => {
    it('should return correct list of available moves', () => {
      const game = createGame([
        [1, 0, 0],
        [2, 1, 0],
        [0, 2, 2],
      ]);

      expect(gameService.getAvailableMoves(game)).toEqual([
        [0, 1],
        [0, 2],
        [1, 2],
        [2, 0],
      ]);
    });
  });

  describe('isGameOver', () => {
    it('should detect win in a row', () => {
      const game = createGame([
        [1, 1, 1],
        [0, 2, 0],
        [2, 0, 0],
      ]);
      expect(gameService.isGameOver(game)).toBe(true);
    });

    it('should detect win in a column', () => {
      const game = createGame([
        [2, 1, 0],
        [2, 1, 0],
        [2, 0, 1],
      ]);
      expect(gameService.isGameOver(game)).toBe(true);
    });

    it('should detect win in main diagonal', () => {
      const game = createGame([
        [1, 2, 0],
        [0, 1, 2],
        [0, 0, 1],
      ]);
      expect(gameService.isGameOver(game)).toBe(true);
    });

    it('should detect win in anti-diagonal', () => {
      const game = createGame([
        [0, 2, 1],
        [0, 1, 2],
        [1, 0, 0],
      ]);
      expect(gameService.isGameOver(game)).toBe(true);
    });
  });
});
