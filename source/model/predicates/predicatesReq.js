// const predicateTypes = [
//     'PredicateAtom',
//     'PredicateGroup',
//     'PredicateObject',
// ];

const basePredicates = [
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
    {
        name: 'Atom',
        type: 'PredicateAtom',
        baseRi: '254fb029-b4ed-40d0-a8af-36893a6eb8cb',
        comparisons: ['equal', 'not_equal'],
    },
    {
        name: 'Err',
        type: 'PredicateObject',
        baseRi: '123',
    },
];

const childPredicates = {
    'ce4e2227-a762-4463-b2e5-103d4e7bc9d4': [
        {
            name: 'Ham',
            type: 'PredicateAtom',
            baseRi: 'e8f68267-d174-4686-845c-73080801e3ab',
            comparisons: ['equal', 'not_equal'],
        },
        {
            name: 'Cheese',
            type: 'PredicateAtom',
            baseRi: '12eafbda-209f-4c89-b82a-d131dbaefcf6',
            comparisons: ['equal', 'not_equal'],
        },
    ],
    '21e6303c-f0c3-430c-80d0-aa93d805c664': [
        {
            name: 'Engine',
            type: 'PredicateAtom',
            baseRi: '690b3bc4-8d4b-46a2-82b0-c2606d9d17a7',
            comparisons: ['equal', 'not_equal'],
        },
        {
            name: 'Doors num.',
            type: 'PredicateAtom',
            baseRi: 'ca5a0b1f-16f6-437c-8285-68c1c6d971ea',
            comparisons: ['equal', 'not_equal'],
            min: 0,
            max: 10,
        },
    ],
    '08776616-ea19-40f4-91d9-ebbe0ad8c02c': basePredicates,
};

export const loadPredicates = (baseRi = null) => new Promise((resolve, reject) => {
    console.log('loadPredicates', baseRi);
    // Here I'm mocking response from the server.
    setTimeout(() => {
        if (!baseRi) {
            resolve(basePredicates);
        } else if (childPredicates[baseRi]) {
            resolve(childPredicates[baseRi]);
        } else {
            reject(new Error(`No data for the given baseRi ${baseRi}`));
        }
    }, 300);
});

const operators = [
    {name: 'Equal', value: 'eq'},
    {name: 'Not Equal', value: 'neq'},
];

export const loadAtomOperators = (baseRi = null) => new Promise((resolve, reject) => {
    console.log('loadAtomOperators', baseRi);
    // Here I'm mocking response from the server.
    setTimeout(() => {
        resolve(operators);
    }, 300);
});
