import express from 'express';
import { searchModule } from './search';
import { Client } from '@elastic/elasticsearch';

const app = express();

const esClient = new Client({
    node: 'http://localhost:9200',
});

app.get('/health', async (req, res) => {
    try {
        const esHealth = await esClient.cluster.health();
        res.json({ status: 'ok', elasticsearch: esHealth.body });
    } catch (error) {
        if (!(error instanceof Error)) {
            throw error;
        }
        res.status(500).json({ status: 'error', message: error.message });
    }
});

const { controller } = searchModule({ esClient });
app.use('/search', controller);

const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
