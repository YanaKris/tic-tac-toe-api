import { Game } from '../model/game.model';
import {
  GAME_REPOSITORY_PORT,
  GameRepositoryPort,
} from '../port/game.repository.port';
import { Board } from '../model/board.model';
import { v4 as uuidv4 } from 'uuid';
import { Inject, Injectable } from '@nestjs/common';

@Injectable()
export class GameService {
  constructor(
    @Inject(GAME_REPOSITORY_PORT)
    private readonly repository: GameRepositoryPort,
  ) {}

  createGame(): Game {
    const uuid = uuidv4();
    const board: Board = [
      [0, 0, 0],
      [0, 0, 0],
      [0, 0, 0],
    ];
    const game = new Game(uuid, board, 'active');
    this.repository.save(game);
    return game;
  }

  getAvailableMoves(game: Game): [number, number][] {
    return this.findAvailableMoves(game.board);
  }

  findById(id: string): Game {
    const game = this.repository.findById(id);
    if (!game) {
      throw new Error(`Game with id "${id}" not found`);
    }
    return game;
  }

  findAll(): Game[] {
    return this.repository.findAll();
  }

  private findAvailableMoves(board: Board): [number, number][] {
    const moves: [number, number][] = [];
    for (let i = 0; i < board.length; i++) {
      for (let j = 0; j < board[i].length; j++) {
        if (board[i][j] === 0) {
          moves.push([i, j]);
        }
      }
    }
    return moves;
  }

  private getWinnerFromBoard(board: number[][]): number | null {
    const size = board.length;

    // Проверка строк
    for (let i = 0; i < size; i++) {
      const first = board[i][0];
      if (first !== 0 && board[i].every((cell) => cell === first)) {
        return first;
      }
    }

    // Проверка столбцов
    for (let j = 0; j < size; j++) {
      const first = board[0][j];
      if (first !== 0 && board.every((row) => row[j] === first)) {
        return first;
      }
    }

    // Главная диагональ
    const firstDiag = board[0][0];
    if (firstDiag !== 0 && board.every((row, idx) => row[idx] === firstDiag)) {
      return firstDiag;
    }

    // Побочная диагональ
    const secondDiag = board[0][size - 1];
    if (
      secondDiag !== 0 &&
      board.every((row, idx) => row[size - 1 - idx] === secondDiag)
    ) {
      return secondDiag;
    }

    // Проверка на ничью (нет пустых клеток)
    if (board.every((row) => row.every((cell) => cell !== 0))) {
      return 0;
    }

    return null;
  }

  isGameOver(game: Game): boolean {
    return this.getWinnerFromBoard(game.board) !== null;
  }

  private findBestMove(board: Board): [number, number] | null {
    let bestScore = -Infinity;
    let move: [number, number] | null = null;

    for (const [i, j] of this.findAvailableMoves(board)) {
      board[i][j] = 2;
      const score = this.minimax(board, 0, false);
      board[i][j] = 0;
      if (score > bestScore) {
        bestScore = score;
        move = [i, j];
      }
    }

    return move;
  }

  private minimax(board: Board, depth: number, isMaximizing: boolean): number {
    const winner = this.getWinnerFromBoard(board);
    if (winner !== null) {
      if (winner === 2) return 10 - depth;
      if (winner === 1) return depth - 10;
      return 0;
    }

    const moves = this.findAvailableMoves(board);

    if (isMaximizing) {
      let bestScore = -Infinity;
      for (const [i, j] of moves) {
        board[i][j] = 2;
        const score = this.minimax(board, depth + 1, false);
        board[i][j] = 0;
        bestScore = Math.max(score, bestScore);
      }
      return bestScore;
    } else {
      let bestScore = Infinity;
      for (const [i, j] of moves) {
        board[i][j] = 1;
        const score = this.minimax(board, depth + 1, true);
        board[i][j] = 0;
        bestScore = Math.min(score, bestScore);
      }
      return bestScore;
    }
  }

  validateGameBoard(original: Game, updated: Game): boolean {
    const origBoard = original.board;
    const updBoard = updated.board;

    let moveCount = 0;

    for (let i = 0; i < origBoard.length; i++) {
      for (let j = 0; j < origBoard[i].length; j++) {
        if (origBoard[i][j] !== 0 && origBoard[i][j] !== updBoard[i][j]) {
          return false;
        }
        if (origBoard[i][j] === 0 && updBoard[i][j] !== 0) {
          moveCount++;
        }
      }
    }

    return moveCount === 1;
  }

  makePlayerMove(uuid: string, row: number, col: number): Game {
    const game = this.findById(uuid);

    if (game.status !== 'active') {
      throw new Error('Game is already over');
    }

    if (game.board[row][col] !== 0) {
      throw new Error('Invalid move: cell is not empty');
    }

    const newBoard = game.board.map((r) => [...r]);
    newBoard[row][col] = 1; // игрок всегда 1

    let winner = this.getWinnerFromBoard(newBoard);
    let newStatus: Game['status'] = game.status;

    if (winner === 1) {
      newStatus = 'player_won';
    } else if (winner === 0) {
      newStatus = 'draw';
    }

    if (newStatus === 'active') {
      const bestMove = this.findBestMove(newBoard);
      if (bestMove) {
        const [cRow, cCol] = bestMove;
        newBoard[cRow][cCol] = 2; // компьютер всегда 2
        winner = this.getWinnerFromBoard(newBoard);
        if (winner === 2) newStatus = 'computer_won';
        else if (winner === 0) newStatus = 'draw';
      }
    }

    const updatedGame = new Game(game.uuid, newBoard, newStatus);

    this.repository.save(updatedGame);
    return updatedGame;
  }
}
