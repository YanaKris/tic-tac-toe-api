import {
  Body,
  Controller,
  Get,
  HttpException,
  HttpStatus,
  Param,
  Post,
  UsePipes,
  ValidationPipe,
} from '@nestjs/common';
import { GameService } from '../../domain/service/game.service';
import { MakeMoveDto } from '../model/make-move.dto';
import { GameWebMapper } from '../mapper/game-web.mapper';

@Controller('game')
@UsePipes(new ValidationPipe({ transform: true }))
export class GameController {
  constructor(private readonly gameService: GameService) {}

  private formatBoard(board: number[][]): string[] {
    return board.map((row) => row.join(' | '));
  }

  @Post()
  createGame() {
    try {
      const game = this.gameService.createGame();
      return GameWebMapper.toResponse(game);
    } catch (error) {
      console.error('Error in getGame:', error);
      throw new HttpException(
        'Failed to create game',
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  @Get(':uuid')
  getGame(@Param('uuid') uuid: string) {
    try {
      const game = this.gameService.findById(uuid);
      return GameWebMapper.toResponse(game);
    } catch (error) {
      if (error instanceof Error && error.message.includes('not found')) {
        throw new HttpException('Game not found', HttpStatus.NOT_FOUND);
      }
      console.error('Error in getGame:', error);
      throw new HttpException(
        'Internal error',
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  @Get()
  getAllGames() {
    try {
      const games = this.gameService.findAll();
      return games.map((game) => GameWebMapper.toResponse(game));
    } catch (error) {
      console.error('Error in getAllGames:', error);
      throw new HttpException(
        'Internal error',
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  @Post(':uuid/move')
  makePlayerMove(@Param('uuid') uuid: string, @Body() dto: MakeMoveDto) {
    try {
      const game = this.gameService.makePlayerMove(uuid, dto.row, dto.col);
      console.log(this.formatBoard(game.board).join('\n'));
      console.log();
      return {
        ...GameWebMapper.toResponse(game),
      };
    } catch (error: unknown) {
      console.error('Error in makePlayerMove:', error);
      if (error instanceof Error) {
        if (error.message.includes('Invalid move')) {
          throw new HttpException('Invalid move', HttpStatus.BAD_REQUEST);
        }
        if (error.message.includes('not found')) {
          throw new HttpException('Game not found', HttpStatus.NOT_FOUND);
        }
        if (error.message.includes('Game is already over')) {
          throw new HttpException(
            'Game is already over',
            HttpStatus.BAD_REQUEST,
          );
        }
      }
      throw new HttpException(
        'Internal error',
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }
}
