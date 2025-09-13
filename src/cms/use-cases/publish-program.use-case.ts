import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { Program } from '../entities/program.entity';
import type { IProgramRepository } from '../interfaces/program.interface';

@Injectable()
export class PublishProgram {
  constructor(private readonly programRepository: IProgramRepository) {}

  async execute(id: string): Promise<Program> {
    const program = await this.programRepository.findById(id);

    if (!program) {
      throw new NotFoundException(`Program with id ${id} not found`);
    }

    try {
      program.publish();
    } catch (error) {
      throw new BadRequestException(error.message);
    }

    return await this.programRepository.save(program);
  }
}
