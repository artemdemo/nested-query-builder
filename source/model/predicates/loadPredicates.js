import faker from 'faker';
import uuid from 'uuid/v4';

const predicateTypes = [
    'PredicateAtom',
    // 'PredicateGroup',
    'PredicateObject',
];

const basePredictaes = [
    {
        name: 'Bacon',
        type: 'PredicateObject',
        baseRi: 'ce4e2227-a762-4463-b2e5-103d4e7bc9d4',
    },
    {
        name: 'Car',
        type: 'PredicateObject',
        baseRi: '21e6303c-f0c3-430c-80d0-aa93d805c664',
    },
    {
        name: 'Toster',
        type: 'PredicateObject',
        baseRi: '08776616-ea19-40f4-91d9-ebbe0ad8c02c',
    },
];

export const loadPredicates = (baseRi = null) => new Promise((resolve) => {
    // Here I'm mocking response from the server.
    setTimeout(() => {
        resolve([
            {
                name: 'Bacon',
                type: 'PredicateObject',
            },
            {
                name: 'Car',
                type: 'PredicateObject',
            },
            {
                name: 'Toster',
                type: 'PredicateObject',
            },
        ].map((item) => {
            // Base Resource Index
            const baseRi = uuid();
            return {
                ...item,
                value: baseRi,
                baseRi,
            };
        }));
    }, 200);
});
