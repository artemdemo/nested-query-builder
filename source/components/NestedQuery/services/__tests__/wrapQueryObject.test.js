import { predicateTypes } from '../../constants';
import NQAtom from '../../NQAtom';
import NQObject from '../../NQObject';
import NQGroup from '../../NQGroup';
import wrapQueryObject from '../wrapQueryObject';

jest.mock('uuid/v4');

const originConsole = console;

describe('wrapQueryObject', () => {
    beforeAll(() => {
        console = {
            error: () => {},
        };
    });

    afterAll(() => {
        console = originConsole;
    });

    it('should return NQAtom', () => {
        const props = {
            predicate_type: predicateTypes.ATOM,
            name: 'name',
            baseRi: '123-abc',
            value: 'value',
            operator: 'operator',
        };
        const result = wrapQueryObject(props);
        expect(result).toBeInstanceOf(NQAtom);
        expect(result).toEqual({
            ...props,
            valid: true,
        });
    });

    it('should return NQObject', () => {
        const props = {
            predicate_type: predicateTypes.OBJECT,
            name: 'name',
            baseRi: '123-abc',
            predicate: {
                predicate_type: predicateTypes.ATOM,
                valid: true,
            },
        };
        const result = wrapQueryObject(props);
        expect(result).toBeInstanceOf(NQObject);
        expect(result).toEqual({
            ...props,
        });
    });

    it('should return NQGroup', () => {
        const props = {
            predicate_type: predicateTypes.GROUP,
            group_operator: 'AND',
            predicates: [
                {
                    predicate_type: predicateTypes.ATOM,
                    valid: true,
                },
            ],
        };
        const result = wrapQueryObject(props);
        expect(result).toBeInstanceOf(NQGroup);
        expect(result).toEqual({
            ...props,
            valid: true,
        });
    });

    it('should throw if `predicate_type` is unknown', () => {
        expect(() => {
            wrapQueryObject({});
        }).toThrow();
    });
});
