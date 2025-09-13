import { Injectable } from '@nestjs/common';
import { ElasticsearchService } from '@nestjs/elasticsearch';
import { Program } from '../entities/discovered-program.entity';

@Injectable()
export class SearchService {
  private readonly index = 'programs';

  constructor(private readonly elasticsearchService: ElasticsearchService) {}

  async indexProgram(program: Program): Promise<void> {
    await this.elasticsearchService.index({
      index: this.index,
      document: {
        id: program.id,
        title: program.title,
        description: program.description,
        category: program.category,
        language: program.language,
        duration: program.duration,
        publishDate: program.publishDate,
        tags: program.tags,
        viewCount: program.viewCount,
        thumbnailUrl: program.thumbnailUrl,
        createdAt: program.createdAt,
        updatedAt: program.updatedAt,
      },
      id: program.id,
    });
  }

  async search(params: {
    query?: string;
    category?: string;
    language?: string;
    limit?: number;
    offset?: number;
  }): Promise<{ items: Program[]; total: number }> {
    const must: any[] = [];
    const filter: any[] = [];

    if (params.query) {
      must.push({
        multi_match: {
          query: params.query,
          fields: ['title^3', 'description', 'tags^2'],
          type: 'best_fields',
          fuzziness: 'AUTO',
        },
      });
    }

    if (params.category) {
      filter.push({ term: { category: params.category } });
    }

    if (params.language) {
      filter.push({ term: { language: params.language } });
    }

    const body = {
      query: {
        bool: {
          must: must.length > 0 ? must : [{ match_all: {} }],
          filter,
        },
      },
      sort: [
        { _score: { order: 'desc' as const } },
        { viewCount: { order: 'desc' as const } },
        { createdAt: { order: 'desc' as const } },
      ],
      from: params.offset || 0,
      size: params.limit || 20,
    };

    const response = await this.elasticsearchService.search({
      index: this.index,
      ...body,
    });

    const hits = (response as any).hits?.hits || [];
    const totalData = (response as any).hits?.total;
    const total = typeof totalData === 'object' ? totalData.value : totalData || 0;

    const items = hits.map((hit: any) => ({
      id: hit._source.id,
      title: hit._source.title,
      description: hit._source.description,
      category: hit._source.category,
      language: hit._source.language,
      duration: hit._source.duration,
      publishDate: hit._source.publishDate,
      tags: hit._source.tags,
      viewCount: hit._source.viewCount,
      thumbnailUrl: hit._source.thumbnailUrl,
      createdAt: hit._source.createdAt,
      updatedAt: hit._source.updatedAt,
      score: hit._score,
    }));

    return { items, total: typeof total === 'number' ? total : 0 };
  }

  async getSuggestions(prefix: string): Promise<Program[]> {
    try {
      if (!prefix || prefix.trim().length === 0) {
        return await this.getTrending(10);
      }

      // Use a simpler but effective multi-match query
      const response = await this.elasticsearchService.search({
        index: this.index,
        query: {
          multi_match: {
            query: prefix,
            fields: ['title^3', 'description^1', 'tags^2'],
            type: 'phrase_prefix',
            fuzziness: 'AUTO',
            max_expansions: 50,
          },
        },
        sort: [
          { _score: { order: 'desc' } },
          { viewCount: { order: 'desc' } },
          { createdAt: { order: 'desc' } },
        ],
        size: 10,
      });

      const hits = (response as any).hits?.hits || [];
      const items: Program[] = hits.map((hit: any) => ({
        id: hit._source.id,
        title: hit._source.title,
        description: hit._source.description,
        category: hit._source.category,
        language: hit._source.language,
        duration: hit._source.duration,
        publishDate: hit._source.publishDate,
        tags: hit._source.tags,
        viewCount: hit._source.viewCount,
        thumbnailUrl: hit._source.thumbnailUrl,
        createdAt: hit._source.createdAt,
        updatedAt: hit._source.updatedAt,
        score: hit._score,
      }));
      
      return items;

    } catch (error) {
      console.error('Error getting suggestions:', error);
      return [];
    }
  }

  async getTrending(limit: number = 10): Promise<Program[]> {
    const response = await this.elasticsearchService.search({
      index: this.index,
      query: {
        match_all: {},
      },
      sort: [
        { viewCount: { order: 'desc' } },
        { createdAt: { order: 'desc' } },
      ],
      size: limit,
    });

    const hits = (response as any).hits?.hits || [];
    return hits.map((hit: any) => ({
      id: hit._source.id,
      title: hit._source.title,
      description: hit._source.description,
      category: hit._source.category,
      language: hit._source.language,
      duration: hit._source.duration,
      publishDate: hit._source.publishDate,
      tags: hit._source.tags,
      viewCount: hit._source.viewCount,
      thumbnailUrl: hit._source.thumbnailUrl,
      createdAt: hit._source.createdAt,
      updatedAt: hit._source.updatedAt,
    }));
  }

  async getRecommendations(programId: string, limit: number = 10): Promise<Program[]> {
    // First get the program
    const currentProgram = await this.elasticsearchService.get({
      index: this.index,
      id: programId,
    });

    // Find similar programs
    const response = await this.elasticsearchService.search({
      index: this.index,
      body: {
        query: {
          more_like_this: {
            fields: ['title', 'description', 'tags', 'category'],
            like: [
              {
                _index: this.index,
                _id: programId,
              },
            ],
            min_term_freq: 1,
            max_query_terms: 12,
          },
        },
        size: limit,
      },
    } as any);

    const hits = (response as any).hits?.hits || [];
    return hits.map((hit: any) => ({
      id: hit._source.id,
      title: hit._source.title,
      description: hit._source.description,
      category: hit._source.category,
      language: hit._source.language,
      duration: hit._source.duration,
      publishDate: hit._source.publishDate,
      tags: hit._source.tags,
      viewCount: hit._source.viewCount,
      thumbnailUrl: hit._source.thumbnailUrl,
      createdAt: hit._source.createdAt,
      updatedAt: hit._source.updatedAt,
    }));
  }
}