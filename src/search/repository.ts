import { Client } from '@elastic/elasticsearch';
import { SearchRequest } from '@elastic/elasticsearch/api/types.js';

type SearchRepositoryDeps = {
    esClient: Client;
};

export const searchRepository = ({ esClient }: SearchRepositoryDeps) => {
    return {
        searchByCityAndCountry: ({ query, size }: { query: string; size: number }) => {
            return esClient.search({
                index: 'cities',
                body: {
                    query: {
                        multi_match: {
                            query,
                            fields: ['city', 'country'],
                        },
                    },
                    size,
                },
            });
        },
    };
};

export type SearchRepository = ReturnType<typeof searchRepository>;
