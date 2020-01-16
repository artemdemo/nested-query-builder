import removePredicate, { isEmptyGroup } from '../removePredicate';
import NQGroup from '../../NQGroup';
import NQAtom from '../../NQAtom';
import NQObject from '../../NQObject';
import NQRule from '../../NQRule';

jest.mock('uuid/v4');

describe('removePredicate', () => {
    describe('isEmptyGroup', () => {
        it('should return "true" for empty group', () => {
            const group = new NQGroup({});
            expect(isEmptyGroup(group)).toBe(true);
        });

        it('should return "false" for non empty group', () => {
            const group = new NQGroup({
                predicates: [
                    new NQAtom({}),
                ],
            });
            expect(isEmptyGroup(group)).toBe(false);
        });

        it('should return "false" for general object', () => {
            expect(isEmptyGroup({})).toBe(false);
        });
    });

    describe('removePredicate', () => {
        it('should remove predicate from a group', () => {
            const predicate = new NQAtom({});
            const query = new NQGroup({
                predicates: [
                    new NQAtom({}),
                    predicate,
                ],
            });
            expect(removePredicate(query, predicate))
                .toEqual(new NQGroup({
                    predicates: [
                        predicate,
                    ],
                }));
        });

        it('should remove child group if empty', () => {
            const predicate = new NQAtom({});
            const query = new NQGroup({
                predicates: [
                    new NQAtom({}),
                    new NQGroup({
                        predicates: [
                            predicate,
                        ],
                    }),
                ],
            });
            expect(removePredicate(query, predicate))
                .toEqual(new NQGroup({
                    predicates: [
                        new NQAtom({}),
                    ],
                }));
        });

        it('should keep root group even if empty', () => {
            const predicate = new NQAtom({});
            const query = new NQGroup({
                predicates: [
                    predicate,
                ],
            });
            expect(removePredicate(query, predicate))
                .toEqual(new NQGroup({
                    predicates: [],
                }));
        });

        describe('query == NQObject', () => {
            it('should remove predicate from a group of an object', () => {
                const predicate = new NQAtom({});
                const query = new NQObject({
                    child: new NQGroup({
                        predicates: [
                            new NQAtom({}),
                            new NQAtom({}),
                            predicate,
                        ],
                    }),
                });
                expect(removePredicate(query, predicate))
                    .toEqual(new NQObject({
                        child: new NQGroup({
                            predicates: [
                                new NQAtom({}),
                                new NQAtom({}),
                            ],
                        }),
                    }));
            });

            it('should remove predicate from a group of an object and drop NQGroup', () => {
                const predicate = new NQAtom({});
                const query = new NQObject({
                    child: new NQGroup({
                        predicates: [
                            new NQAtom({}),
                            predicate,
                        ],
                    }),
                });
                expect(removePredicate(query, predicate))
                    .toEqual(new NQObject({
                        child: predicate,
                    }));
            });

            it('should replace empty group in an object with NQRule', () => {
                const predicate = new NQAtom({});
                const query = new NQObject({
                    child: new NQGroup({
                        predicates: [
                            predicate,
                        ],
                    }),
                });
                expect(removePredicate(query, predicate))
                    .toEqual(new NQObject({
                        child: new NQRule({}),
                    }));
            });

            it('should replace child of an object with NQRule', () => {
                const predicate = new NQAtom({});
                const query = new NQObject({
                    child: predicate,
                });
                expect(removePredicate(query, predicate))
                    .toEqual(new NQObject({
                        child: new NQRule({}),
                    }));
            });

            it('should handle object child in object', () => {
                const predicate = new NQAtom({});
                const query = new NQObject({
                    child: new NQObject({
                        child: predicate,
                    }),
                });
                expect(removePredicate(query, predicate))
                    .toEqual(new NQObject({
                        child: new NQObject({
                            child: new NQRule({}),
                        }),
                    }));
            });
        });
    });
});
