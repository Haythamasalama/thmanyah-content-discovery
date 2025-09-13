import { ApiProperty } from '@nestjs/swagger';

export class ProgramDiscoveryResponseDto {
  @ApiProperty()
  id: string;

  @ApiProperty()
  title: string;

  @ApiProperty()
  description: string;

  @ApiProperty()
  category: string;

  @ApiProperty()
  language: string;

  @ApiProperty()
  duration: number;

  @ApiProperty({ required: false })
  publishDate?: Date;

  @ApiProperty({ type: [String] })
  tags: string[];

  @ApiProperty()
  viewCount: number;

  @ApiProperty({ required: false })
  thumbnailUrl?: string;

  @ApiProperty({ required: false })
  score?: number;
}

export class SearchResponseDto {
  @ApiProperty({ type: [ProgramDiscoveryResponseDto] })
  items: ProgramDiscoveryResponseDto[];

  @ApiProperty()
  total: number;

  @ApiProperty()
  limit: number;

  @ApiProperty()
  offset: number;
}