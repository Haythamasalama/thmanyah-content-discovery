import { Module } from '@nestjs/common';
import { ElasticsearchModule } from '@nestjs/elasticsearch';
import { SearchService } from './services/search.service';
import { DiscoveryController } from './presentation/controllers/discovery.controller';

@Module({
  imports: [
    ElasticsearchModule.register({
      node: process.env.ELASTICSEARCH_NODE || 'http://localhost:9200',
    }),
  ],
  controllers: [DiscoveryController],
  providers: [SearchService],
  exports: [SearchService],
})
export class DiscoveryModule {}