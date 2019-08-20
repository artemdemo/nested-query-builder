/* eslint-disable consistent-return, max-len,import/newline-after-import */
const uuid = require('uuid/v1');
const faker = require('faker');

const predicatesRegex = /\/api\/predicates/;
const predicates = () => {
    return [
        {
            name: faker.company.productName(),
            id: uuid(),
        },
        {
            name: 'HW module',
            id: uuid(),
        },
        {
            name: 'SW module',
            id: uuid(),
        },
    ];
};

const predicatesByIdRegex = /\/api\/predicates\/(\S+)$/;
const predicatesById = () => {
    return [
        {
            name: 'Name',
            id: uuid(),
        },
        {
            name: 'Version',
            id: uuid(),
        },
        {
            name: 'Type',
            id: uuid(),
        },
    ];
};

module.exports = {
    '/api': {
        bypass: (req, res) => {
            const testUrl = (urlRegex, method = 'GET') => urlRegex.test(req.url) && req.method === method;

            switch (true) {
                case testUrl(predicatesRegex):
                    res.json(predicates());
                    return true;
                case testUrl(predicatesByIdRegex):
                    res.json(predicatesById());
                    return true;
                default:
                    return '/index.html';
            }
        },
    },
};
