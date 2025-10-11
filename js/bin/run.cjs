#!/usr/bin/env node

const { startSideplex } = require('../dist/index.js');

startSideplex()
    .then(result => {
        process.exit(result.code ?? 0);
    })
    .catch(error => {
        console.error('Error starting sideplex:', error.message);
        process.exit(1);
    });
