import { Board, CellValue } from '../../domain/model/board.model';

export interface GameWebInterface {
  uuid: string;
  board: Board;
  status: string;
  currentPlayer: CellValue;
}
