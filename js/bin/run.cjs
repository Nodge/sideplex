#!/usr/bin/env node

const { startMultiplexer } = require('../dist/index.js');

startMultiplexer()
    .then(result => {
        process.exit(result.code ?? 0);
    })
    .catch(error => {
        console.error('Error starting multiplexer:', error.message);
        process.exit(1);
    });
