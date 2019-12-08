import NQObject from '../../NQObject';
import NQGroup from '../../NQGroup';
import addToParent from '../addToParent';

jest.mock('uuid/v4');

describe('addToParent', () => {
    it('should return `null` if not NQObject and not NQGroup', () => {
        expect(addToParent({}, {})).toBe(null);
    });

    it('should handle NQGroup as parent', () => {
        const child = { name: 'new child' };
        const parent = new NQGroup({
            predicates: [
                { name: 'first child' },
            ],
        });
        const result = addToParent(parent, child);
        expect(result).toBeInstanceOf(NQGroup);
        expect(result).toEqual(new NQGroup({
            predicates: [
                { name: 'first child' },
                { name: 'new child' },
            ],
        }));
    });

    describe('should handle NQObject as parent', () => {
        const child = { name: 'new child' };

        it('should handle parent.predicate instanceof NQGroup', () => {
            const parent = new NQObject({
                predicate: new NQGroup({
                    predicates: [
                        { name: 'first child' },
                    ],
                }),
            });
            const result = addToParent(parent, child);
            expect(result).toBeInstanceOf(NQObject);
            expect(result.predicate).toBeInstanceOf(NQGroup);
            expect(result).toEqual(new NQObject({
                predicate: new NQGroup({
                    predicates: [
                        { name: 'first child' },
                        { name: 'new child' },
                    ],
                }),
            }));
        });

        it('should handle parent.predicate of being simple object', () => {
            const parent = new NQObject({
                predicate: { name: 'first child' },
            });
            const result = addToParent(parent, child);
            expect(result).toBeInstanceOf(NQObject);
            expect(result.predicate).toBeInstanceOf(NQGroup);
            expect(result).toEqual(new NQObject({
                predicate: new NQGroup({
                    predicates: [
                        { name: 'first child' },
                        { name: 'new child' },
                    ],
                }),
            }));
        });
    });
});
