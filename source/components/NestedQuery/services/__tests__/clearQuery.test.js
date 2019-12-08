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
            _$id: '123-abc',
            data: {},
            valid: true,
        };
        expect(clearQuery(query)).toEqual(props);
    });
});
