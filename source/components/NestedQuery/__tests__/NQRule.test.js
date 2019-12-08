import NQRule from '../NQRule';
import NQBaseRule from '../NQBaseRule';

jest.mock('uuid/v4');

const uuidMock = require('uuid/v4');
const uuid = 'mock-uuid';

describe('NQRule', () => {
    beforeAll(() => {
        uuidMock.mockImplementation(() => uuid);
    });

    it('should define without data', () => {
        const rule = new NQRule({});
        expect(rule).toBeInstanceOf(NQRule);
        expect(rule).toBeInstanceOf(NQBaseRule);
        expect(rule.data).toBe(undefined);
        expect(rule._$id).toBe(uuid);
        expect(rule.valid).toBe(true);
    });

    it('should define valid', () => {
        const data = {};
        const rule = new NQRule({
            valid: false,
        }, data);
        expect(rule.valid).toBe(false);
    });
});
