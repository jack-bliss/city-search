import { Router } from 'express';
import { SearchService } from './service';

type SearchControllerDeps = {
    service: SearchService;
};

export const searchController = ({ service }: SearchControllerDeps) => {
    const router = Router();

    router.get('/', async (req, res) => {
        const query = String(req.query.q);
        const size = req.query.size ? Number(req.query.size) : 10;
        const result = await service.search({ query, size });
        res.json(result);
    });

    return router;
};
