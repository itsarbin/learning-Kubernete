import express from 'express';
import morgan from 'morgan';
import {createProxyMiddleware} from 'http-proxy-middleware';

const app = express();
app.use(morgan('combined'));

app.get('/api/router/healthz', (req, res) => {
    res.status(200).json({ status: 'ok', message: 'Router server is healthy!' });
});

app.get('/api/router/readyz', (req, res) => {
    res.status(200).json({ status: 'ok', message: 'Router server is ready!' });
});


const proxies = {};

const getProxy = (sandboxId, target)=>{
    if(!proxies[sandboxId]){
        proxies[sandboxId] = createProxyMiddleware({
            target,
            changeOrigin: true,
            ws: true,
        })
    }

    return proxies[sandboxId];
}

app.use((req, res, next)=>{
    const host = req.headers.host;
    const sandboxId = host.split('.')[0];
    const target = `http://sandbox-service-${sandboxId}`

    return getProxy(sandboxId, target)(req, res, next);
})
export default app;