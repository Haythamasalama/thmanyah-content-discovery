import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Program } from '../entities/program.entity';
import { IProgramRepository } from '../interfaces/program.interface';
import { ProgramOrmEntity } from '../entities/program.orm-entity';
import { ProgramMapper } from '../mappers/program.mapper';
import { ProgramStatus } from '../value-objects/program-status.enum';

@Injectable()
export class ProgramRepository implements IProgramRepository {
  constructor(
    @InjectRepository(ProgramOrmEntity)
    private readonly repository: Repository<ProgramOrmEntity>,
  ) {}

  async save(program: Program): Promise<Program> {
    const ormEntity = this.repository.create(
      ProgramMapper.toPersistence(program),
    );
    const saved = await this.repository.save(ormEntity);
    const domainProgram = ProgramMapper.toDomain(saved);
    if (!domainProgram) {
      throw new Error('Failed to save program');
    }
    return domainProgram;
  }

  async findById(id: string): Promise<Program | null> {
    const entity = await this.repository.findOne({ where: { id } });
    return entity ? ProgramMapper.toDomain(entity) : null;
  }

  async findAll(params?: {
    limit?: number;
    offset?: number;
    status?: string;
    category?: string;
  }): Promise<{ items: Program[]; total: number }> {
    const query = this.repository.createQueryBuilder('program');

    if (params?.status) {
      query.andWhere('program.status = :status', { status: params.status });
    }

    if (params?.category) {
      query.andWhere('program.category = :category', {
        category: params.category,
      });
    }

    query.orderBy('program.createdAt', 'DESC');

    if (params?.offset) {
      query.skip(params.offset);
    }

    if (params?.limit) {
      query.take(params.limit);
    }

    const [items, total] = await query.getManyAndCount();

    return {
      items: items.map(ProgramMapper.toDomain).filter((p): p is Program => p !== null),
      total,
    };
  }

  async update(id: string, program: Partial<Program>): Promise<Program> {
    await this.repository.update(id, ProgramMapper.toPersistence(program as Program));
    const updatedProgram = await this.findById(id);
    if (!updatedProgram) {
      throw new Error(`Program with id ${id} not found after update`);
    }
    return updatedProgram;
  }

  async delete(id: string): Promise<void> {
    await this.repository.softDelete(id);
  }

  async findByCategory(category: string): Promise<Program[]> {
    const entities = await this.repository.find({
      where: { category },
      order: { createdAt: 'DESC' },
    });
    return entities.map(ProgramMapper.toDomain).filter((p): p is Program => p !== null);
  }

  async findPublished(): Promise<Program[]> {
    const entities = await this.repository.find({
      where: { status: ProgramStatus.PUBLISHED },
      order: { publishDate: 'DESC' },
    });
    return entities.map(ProgramMapper.toDomain).filter((p): p is Program => p !== null);
  }

  async search(query: string): Promise<Program[]> {
    const entities = await this.repository
      .createQueryBuilder('program')
      .where('program.title ILIKE :query', { query: `%${query}%` })
      .orWhere('program.description ILIKE :query', { query: `%${query}%` })
      .orWhere('program.tags @> :tag', { tag: [query] })
      .orderBy('program.viewCount', 'DESC')
      .getMany();

    return entities.map(ProgramMapper.toDomain).filter((p): p is Program => p !== null);
  }
}