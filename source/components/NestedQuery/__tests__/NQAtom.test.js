import NQAtom from '../NQAtom';
import NQBaseRule from '../NQBaseRule';
import { predicateTypes } from '../constants';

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
            valid: true,
        };
        const atom = new NQAtom(props);
        expect(atom).toBeInstanceOf(NQAtom);
        expect(atom).toBeInstanceOf(NQBaseRule);
        expect(atom.data).toBe(undefined);
        expect(atom.predicate_type).toBe(predicateTypes.ATOM);
        expect(atom.name).toBe(props.name);
        expect(atom.baseRi).toBe(props.baseRi);
        expect(atom.value).toBe(props.value);
        expect(atom.operator).toBe(props.operator);
        expect(atom.valid).toBe(props.valid);
        expect(atom._$id).toBe(uuid);
    });

    it('should define with data', () => {
        const data = {};
        const atom = new NQAtom({}, data);
        expect(atom.data).toBe(data);
        expect(atom.name).toBe(undefined);
        expect(atom.baseRi).toBe(undefined);
        expect(atom.value).toBe(undefined);
        expect(atom.operator).toBe(undefined);
        expect(atom.valid).toBe(true);
        expect(atom._$id).toBe(uuid);
    });

    it('should define with $id', () => {
        const props = {
            _$id: 'custom-123',
        };
        const atom = new NQAtom(props);
        expect(atom._$id).toBe(props._$id);
    });

    it('should define valid=false', () => {
        const props = {
            valid: false,
        };
        const atom = new NQAtom(props);
        expect(atom.valid).toBe(props.valid);
    });
});
