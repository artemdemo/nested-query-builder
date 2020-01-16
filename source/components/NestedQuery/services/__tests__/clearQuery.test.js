import { predicateTypes } from '../../constants';
import NQObject from '../../NQObject';
import NQGroup from '../../NQGroup';
import clearQuery from '../clearQuery';

describe('clearQuery', () => {
    it('should omit props for simple object', () => {
        const props = {
            name: 'name',
        };
        const query = {
            ...props,
            _$id: '000-abc',
            data: {},
            valid: true,
        };
        expect(clearQuery(query)).toEqual(props);
    });

    it('should omit for NQObject', () => {
        const props = {
            predicate_type: predicateTypes.OBJECT,
            name: 'name',
            predicate: {
                baseRi: '123-abc',
            },
        };
        const query = new NQObject({
            ...props,
            _$id: '000-abc',
        });
        expect(clearQuery(query)).toEqual(props);
    });

    it('should omit for NQGroup', () => {
        const props = {
            predicate_type: predicateTypes.GROUP,
            group_operator: 'AND',
            predicates: [
                { baseRi: '123-abc' },
                { baseRi: '456-abc' },
            ],
        };
        const query = new NQGroup({
            ...props,
            _$id: '000-abc',
            valid: true,
        });
        expect(clearQuery(query)).toEqual(props);
    });
});
