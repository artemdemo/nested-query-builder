/* eslint-disable no-global-assign */
import updatePredicate from '../updatePredicate';
import NQAtom from '../../NQAtom';
import NQObject from '../../NQObject';
import NQGroup from '../../NQGroup';
import NQRule from '../../NQRule';
import { $ID } from '../../NQBaseRule';

jest.mock('uuid/v4');

const originConsole = console;

describe('updatePredicate', () => {
    beforeAll(() => {
        console = {
            log: () => {},
            warn: () => {},
        };
    });

    afterAll(() => {
        console = originConsole;
    });

    it('should handle query as NQGroup', () => {
        const oldAtom = new NQAtom({ name: 'old atom' });
        const newAtom = new NQAtom({ name: 'new atom' });
        const query = new NQGroup({
            predicates: [
                oldAtom,
            ],
        });
        expect(updatePredicate(query, oldAtom, newAtom)).toEqual(new NQGroup({
            predicates: [
                newAtom,
            ],
        }));
    });

    it('should handle query as NQObject', () => {
        const oldAtom = new NQAtom({ name: 'old atom' });
        const newAtom = new NQAtom({ name: 'new atom' });
        const query = new NQObject({
            child: oldAtom,
        });
        expect(updatePredicate(query, oldAtom, newAtom)).toEqual(new NQObject({
            child: newAtom,
        }));
    });

    it('should return query if nothing fits', () => {
        const query = new NQAtom({});
        const oldPredicate = new NQObject({});
        const newPredicate = new NQObject({});
        expect(updatePredicate(query, oldPredicate, newPredicate)).toBe(query);
    });

    describe('query === oldPredicate', () => {
        it('new predicate is NQAtom', () => {
            const query = new NQAtom({ name: 'old atom' });
            const newPredicate = new NQAtom({ name: 'new atom' });
            expect(updatePredicate(query, query, newPredicate)).toEqual(newPredicate);
        });

        it('new predicate is NQObject', () => {
            const query = new NQObject({ name: 'old object' });
            const newPredicate = new NQObject({ name: 'new object' });
            expect(updatePredicate(query, query, newPredicate)).toEqual(newPredicate);
        });

        it('new predicate is NQGroup', () => {
            const query = new NQGroup({ operator: 'AND' });
            const newPredicate = new NQGroup({ name: 'OR' });
            expect(updatePredicate(query, query, newPredicate)).toEqual(newPredicate);
        });

        it('new predicate is NQRule', () => {
            const query = new NQRule({ valid: false });
            const newPredicate = new NQRule({ name: true });
            expect(updatePredicate(query, query, newPredicate)).toEqual(newPredicate);
        });

        it('should not maintain previous id if not provided', () => {
            const query = new NQAtom({
                name: 'old atom',
                [$ID]: null,
            });
            const newPredicate = new NQAtom({ name: 'new atom' });
            expect(updatePredicate(query, query, newPredicate)).toEqual({
                ...newPredicate,
            });
        });

        it('should maintain previous id', () => {
            const id = '_123!_';
            const query = new NQAtom({
                name: 'old atom',
                [$ID]: id,
            });
            const newPredicate = new NQAtom({ name: 'new atom' });
            expect(updatePredicate(query, query, newPredicate)).toEqual({
                ...newPredicate,
                [$ID]: id,
            });
        });

        it('should maintain previous data', () => {
            const data = {
                name: 'prev data',
            };
            const query = new NQAtom({ name: 'old atom' }, data);
            const newPredicate = new NQAtom({ name: 'new atom' });
            expect(updatePredicate(query, query, newPredicate)).toEqual({
                ...newPredicate,
                data,
            });
        });

        it('should throw if newPredicate is of unknown instance', () => {
            const query = new NQAtom({ name: 'old atom' });
            const newPredicate = { name: 'new atom' };
            expect(() => {
                updatePredicate(query, query, newPredicate);
            }).toThrowError();
        });
    });
});
