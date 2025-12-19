import { SearchRepository } from './repository';

type SearchServiceDeps = {
    repository: SearchRepository;
};

export const searchService = ({ repository }: SearchServiceDeps) => {
    return {
        search: async ({ query, size }: { query: string; size: number }) => {
            return repository.searchByCityAndCountry({ query, size });
        },
    };
};

export type SearchService = ReturnType<typeof searchService>;
