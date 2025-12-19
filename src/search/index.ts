import { Client } from '@elastic/elasticsearch';
import { searchRepository } from './repository';
import { searchService } from './service';
import { searchController } from './controller';

type SearchModuleDeps = {
    esClient: Client;
};

export const searchModule = ({ esClient }: SearchModuleDeps) => {
    const repository = searchRepository({ esClient });
    const service = searchService({ repository });
    const controller = searchController({ service });

    return {
        controller,
        service,
        repository,
    };
};
