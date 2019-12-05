import { predicateTypes } from '../constants';
import NQAtom from '../NQAtom';
import NQObject from '../NQObject';
import NQGroup from '../NQGroup';

/**
 * Receive query as a simple object and wrap it into NQ objects.
 * @param query {object}
 * @param query.predicate_type {string}
 * @param query.predicate {?object}
 * @param query.predicates {?array}
 */
const wrapQueryObject = (query) => {
    if (query.predicate_type === predicateTypes.ATOM) {
        return new NQAtom(query);
    }
    if (query.predicate_type === predicateTypes.OBJECT) {
        return new NQObject({
            ...query,
            predicate: wrapQueryObject(query.predicate),
        });
    }
    if (query.predicate_type === predicateTypes.GROUP) {
        return new NQGroup({
            ...query,
            predicates: query.predicates.map(item => wrapQueryObject(item)),
        });
    }
    console.error(query);
    throw new Error('Unknown query type. See the object above.');
};

export default wrapQueryObject;
