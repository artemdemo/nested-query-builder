import NQBaseRule from '../NQBaseRule';

jest.mock('uuid/v4');

const uuidMock = require('uuid/v4');
const uuid = 'mock-uuid';

describe('NQBaseRule', () => {
    beforeAll(() => {
        uuidMock.mockImplementation(() => uuid);
    });

    it('should define without data', () => {
        const rule = new NQBaseRule({});
        expect(rule).toBeInstanceOf(NQBaseRule);
        expect(rule).toBeInstanceOf(NQBaseRule);
        expect(rule.data).toBe(undefined);
        expect(rule._$id).toBe(uuid);
    });

    it('should define with data', () => {
        const data = {};
        const rule = new NQBaseRule({}, data);
        expect(rule.data).toBe(data);
        expect(rule._$id).toBe(uuid);
    });

    it('should define with $id', () => {
        const props = {
            _$id: 'custom-123',
        };
        const rule = new NQBaseRule(props);
        expect(rule._$id).toBe(props._$id);
    });
});
