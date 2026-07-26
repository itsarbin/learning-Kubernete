import {k8sCoreV1Api} from './config.js';

export const createService = async (sandboxId) => {
    const serviceManifest = {
        apiVersion: 'v1',
        kind: 'Service',
        metadata: {
            name: `sandbox-service-${sandboxId}`,
            labels: {
                app: 'sandbox-service',
                sandboxId: sandboxId
            }
        },
        spec: {
            selector: {
                app: 'sandbox-pod',
                sandboxId: sandboxId
            },
            ports: [
                {
                    port: 80,
                    targetPort: 5173,
                    name: 'http',
                    protocol: 'TCP'
                }
            ],
            type: 'ClusterIP'
        }
    };

    const response = await k8sCoreV1Api.createNamespacedService({
        namespace: 'default',
        body: serviceManifest
    });

    return response;
};
