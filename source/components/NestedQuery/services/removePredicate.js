import _without from 'lodash/without';
import NQGroup from '../NQGroup';
import NQObject from '../NQObject';
import NQRule from '../NQRule';

/**
 * Check whether given variable is empty NQGroup.
 * (List of predicates is empty)
 * @param predicate {*}
 * @returns {boolean}
 */
export const isEmptyGroup = (predicate) => {
    return predicate instanceof NQGroup && predicate.predicates.length === 0;
};

/**
 * Remove predicate from the given query
 * @param query {NQObject|NQGroup|NQRule} - original query object
 * @param predicate {NQObject|NQRule} - predicate that need to be deleted
 * @returns {NQRule|NQGroup|NQObject}
 */
const removePredicate = (query, predicate) => {
    if (query instanceof NQGroup) {
        if (query.predicates.includes(predicate)) {
            const predicates = _without(query.predicates, predicate);
            if (predicates.length === 1) {
                return predicates[0];
            }
            return new NQGroup({
                ...query,
                predicates,
            }, query.data);
        }
        return new NQGroup({
            ...query,
            predicates: query.predicates
                .map(item => removePredicate(item, predicate))
                .filter(item => !isEmptyGroup(item)),
        }, query.data);
    }

    if (query instanceof NQObject) {
        if (query.predicate instanceof NQGroup) {
            return new NQObject({
                ...query,
                predicate: removePredicate(query.predicate, predicate),
            }, query.data);
        } else if (query.predicate === predicate) {
            query.predicate = new NQRule({});
        }
    }

    return query;
};

export default removePredicate;
