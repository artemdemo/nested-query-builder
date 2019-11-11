import NQAtom from '../NQAtom';

jest.mock('uuid/v4');

const uuidMock = require('uuid/v4');
const uuid = 'mock-uuid';

describe('NQAtom', () => {
    beforeAll(() => {
        uuidMock.mockImplementation(() => uuid);
    });

    it('should define with props', () => {
        const props = {
            name: 'Some name',
            baseRi: '123-u',
            value: 'some value',
            operator: 'some operator',
        };
        const atom = new NQAtom(props);
        expect(atom.data).toBe(undefined);
        expect(atom.name).toBe(props.name);
        expect(atom.baseRi).toBe(props.baseRi);
        expect(atom.value).toBe(props.value);
        expect(atom.operator).toBe(props.operator);
        expect(atom._$id).toBe(uuid);
    });

    it('should define with data', () => {
        const data = {};
        const atom = new NQAtom({}, data);
        expect(atom.data).toBe(data);
    });
});
