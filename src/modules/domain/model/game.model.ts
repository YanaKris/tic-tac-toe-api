import { Board, CellValue } from './board.model';

export class Game {
  constructor(
    public uuid: string,
    public board: Board,
    public status: string,
    public currentPlayer: CellValue = 1,
  ) {}
}
