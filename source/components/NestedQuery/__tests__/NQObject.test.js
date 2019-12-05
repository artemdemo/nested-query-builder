import NQObject from '../NQObject';
import NQBaseRule from '../NQBaseRule';
import { predicateTypes } from '../constants';

jest.mock('uuid/v4');

const uuidMock = require('uuid/v4');
const uuid = 'mock-uuid';

describe('NQObject', () => {
    beforeAll(() => {
        uuidMock.mockImplementation(() => uuid);
    });

    it('should define with props', () => {
        const props = {
            name: 'Some name',
            baseRi: '123-u',
            predicate: {},
        };
        const object = new NQObject(props);
        expect(object).toBeInstanceOf(NQObject);
        expect(object).toBeInstanceOf(NQBaseRule);
        expect(object.data).toBe(undefined);
        expect(object.predicate_type).toBe(predicateTypes.OBJECT);
        expect(object.name).toBe(props.name);
        expect(object.baseRi).toBe(props.baseRi);
        expect(object.predicate).toBe(props.predicate);
        expect(object._$id).toBe(uuid);
    });

    it('should define with data', () => {
        const data = {};
        const object = new NQObject({}, data);
        expect(object.data).toBe(data);
        expect(object.name).toBe(undefined);
        expect(object.baseRi).toBe(undefined);
        expect(object.predicate).toBe(undefined);
        expect(object._$id).toBe(uuid);
    });

    it('should define with $id', () => {
        const props = {
            _$id: 'custom-123',
        };
        const object = new NQObject(props);
        expect(object._$id).toBe(props._$id);
    });
});
