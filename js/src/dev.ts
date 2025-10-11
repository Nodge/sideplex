import { startMultiplexer } from './multiplexer';

startMultiplexer({
    panes: [
        {
            name: 'top',
            command: ['htop'],
        },
        {
            name: 'hello',
            command: ['echo', 'Hello, ${username}!'],
        },
    ],
})
    .then(result => {
        process.exit(result.code ?? 0);
    })
    .catch((error: unknown) => {
        console.error('Error starting multiplexer:', error);
        process.exit(1);
    });
