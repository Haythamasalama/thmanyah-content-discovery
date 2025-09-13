import { Injectable } from '@nestjs/common';
import { Program } from '../entities/program.entity';
import type { IProgramRepository } from '../interfaces/program.interface';

@Injectable()
export class GetPrograms {
  constructor(private readonly programRepository: IProgramRepository) {}

  async execute(params?: {
    limit?: number;
    offset?: number;
    status?: string;
    category?: string;
  }): Promise<{ items: Program[]; total: number }> {
    return await this.programRepository.findAll(params);
  }

  async getById(id: string): Promise<Program | null> {
    return await this.programRepository.findById(id);
  }

  async getByCategory(category: string): Promise<Program[]> {
    return await this.programRepository.findByCategory(category);
  }

  async getPublished(): Promise<Program[]> {
    return await this.programRepository.findPublished();
  }
}