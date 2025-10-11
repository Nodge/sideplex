import { startSideplex } from './sideplex';

startSideplex({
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
        console.error('Error starting sideplex:', error);
        process.exit(1);
    });
