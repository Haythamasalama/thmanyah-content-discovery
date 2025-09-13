export class ProgramMetadata {
  producer?: string;
  director?: string;
  originalSource?: string;
  importedFrom?: string;
  importedAt?: Date;
  customFields?: Record<string, any>;

  constructor(params: {
    producer?: string;
    director?: string;
    originalSource?: string;
    importedFrom?: string;
    importedAt?: Date;
    customFields?: Record<string, any>;
  }) {
    this.producer = params.producer;
    this.director = params.director;
    this.originalSource = params.originalSource;
    this.importedFrom = params.importedFrom;
    this.importedAt = params.importedAt;
    this.customFields = params.customFields || {};
  }
}