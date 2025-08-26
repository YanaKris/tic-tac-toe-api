import { Board, CellValue } from './board.entity';

export class GameEntity {
  uuid: string;
  board: Board;
  status: string;
  currentPlayer: CellValue;

  constructor(
    uuid: string,
    board: Board,
    status: string,
    currentPlayer: CellValue = 1,
  ) {
    this.uuid = uuid;
    this.board = board;
    this.status = status;
    this.currentPlayer = currentPlayer;
  }
}
