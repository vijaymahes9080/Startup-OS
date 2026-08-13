import { Module } from '@nestjs/common';
import { PitchEmailController } from './pitch-email.controller.js';

@Module({
  controllers: [PitchEmailController],
})
export class PitchEmailModule {}
