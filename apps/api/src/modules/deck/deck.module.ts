import { Module } from '@nestjs/common';
import { DeckController } from './deck.controller.js';

@Module({
  controllers: [DeckController],
})
export class DeckModule {}
