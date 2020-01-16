import validateQuery from '../validateQuery';
import NQGroup from '../../NQGroup';
import NQAtom from '../../NQAtom';
import NQRule from '../../NQRule';
import NQObject from '../../NQObject';

jest.mock('uuid/v4');

describe('validateQuery', () => {
    it('should validate NQGroup, without predicates', () => {
        const query = new NQGroup({});
        const result = validateQuery(query);
        expect(result.query).toEqual(new NQGroup({
            valid: false,
        }));
        expect(result.isValid).toBe(false);
    });

    it('should validate NQGroup, with 1 predicate', () => {
        const predicates = [
            new NQAtom({value: '1'}),
        ];
        const query = new NQGroup({
            predicates,
        });
        const result = validateQuery(query);
        expect(result.query).toEqual(new NQGroup({
            predicates,
            valid: false,
        }));
        expect(result.isValid).toBe(false);
    });

    it('should validate NQGroup, with 2 predicates', () => {
        const predicates = [
            new NQAtom({value: '1'}),
            new NQAtom({value: '2'}),
        ];
        const query = new NQGroup({
            predicates,
        });
        const result = validateQuery(query);
        expect(result.query).toEqual(new NQGroup({
            predicates,
            valid: true,
        }));
        expect(result.isValid).toBe(true);
    });

    it('should validate NQRule', () => {
        const query = new NQRule({});
        const result = validateQuery(query);
        expect(result.query).toEqual(new NQRule({
            valid: false,
        }));
        expect(result.isValid).toBe(false);
    });

    it('should validate NQAtom, without value', () => {
        const query = new NQAtom({ value: '' });
        const result = validateQuery(query);
        expect(result.query).toEqual(new NQAtom({
            ...query,
            valid: false,
        }));
        expect(result.isValid).toBe(false);
    });

    it('should validate NQAtom, with value', () => {
        const query = new NQAtom({ value: 'atom' });
        const result = validateQuery(query);
        expect(result.query).toEqual(new NQAtom({
            ...query,
            valid: true,
        }));
        expect(result.isValid).toBe(true);
    });

    it('should validate NQObject with NQGroup as child', () => {
        const query = new NQObject({
            predicate: new NQGroup({}),
        });
        const result = validateQuery(query);
        expect(result.query).toEqual(new NQObject({
            predicate: new NQGroup({valid: false}),
        }));
        expect(result.isValid).toBe(false);
    });

    it('should return object at the end and be "valid=true"', () => {
        const query = {};
        const result = validateQuery(query);
        expect(result.query).toBe(query);
        expect(result.isValid).toBe(true);
    });
});
