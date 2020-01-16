import NQGroup from '../NQGroup';
import NQBaseRule from '../NQBaseRule';
import { predicateTypes, operatorTypes } from '../constants';

jest.mock('uuid/v4');

const uuidMock = require('uuid/v4');
const uuid = 'mock-uuid';

describe('NQGroup', () => {
    beforeAll(() => {
        uuidMock.mockImplementation(() => uuid);
    });

    it('should define with props', () => {
        const props = {
            group_operator: operatorTypes.OR,
        };
        const group = new NQGroup(props);
        expect(group).toBeInstanceOf(NQBaseRule);
        expect(group).toBeInstanceOf(NQGroup);
        expect(group.data).toBe(undefined);
        expect(group.predicate_type).toBe(predicateTypes.GROUP);
        expect(group.group_operator).toBe(props.group_operator);
        expect(group.predicates).toEqual([]);
        expect(group._$id).toBe(uuid);
    });

    it('should define with data', () => {
        const data = {};
        const group = new NQGroup({}, data);
        expect(group.data).toBe(data);
        expect(group.group_operator).toBe(operatorTypes.AND);
        expect(group._$id).toBe(uuid);
    });

    it('should define with $id', () => {
        const props = {
            _$id: 'custom-123',
        };
        const group = new NQGroup(props);
        expect(group._$id).toBe(props._$id);
    });

    it('should define valid', () => {
        const props = {
            valid: false,
        };
        const group = new NQGroup(props);
        expect(group.valid).toBe(props.valid);
    });
});
