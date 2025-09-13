import { Program } from '../entities/program.entity';

export interface IProgramRepository {
  save(program: Program): Promise<Program>;
  findById(id: string): Promise<Program | null>;
  findAll(params?: {
    limit?: number;
    offset?: number;
    status?: string;
    category?: string;
  }): Promise<{ items: Program[]; total: number }>;
  update(id: string, program: Partial<Program>): Promise<Program>;
  delete(id: string): Promise<void>;
  findByCategory(category: string): Promise<Program[]>;
  findPublished(): Promise<Program[]>;
  search(query: string): Promise<Program[]>;
}