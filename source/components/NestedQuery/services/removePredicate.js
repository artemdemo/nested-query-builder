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
 * @param query {NQObject|NQGroup|NQRule|NQAtom} - original query object
 * @param predicate {NQObject|NQGroup|NQRule|NQAtom} - predicate that need to be deleted
 * @param dropGroupWrapForOneChild {boolean} - drop group wrap if after deleting there is only one child in it.
 *                                             By default it's `false`, because we don't want it to happen to NQGroup.
 *                                             But in case of NQObject, it's desired behaviour -
 *                                             `child` should be converted to single predicate,
 *                                             in case it is group and has only one predicate.
 *                                             (Especially for the situation when there is nested group with one child)
 * @returns {NQObject|NQGroup|NQRule|NQAtom}
 */
const removePredicate = (query, predicate, dropGroupWrapForOneChild = false) => {
    if (query instanceof NQGroup) {
        if (query.predicates.includes(predicate)) {
            const predicates = _without(query.predicates, predicate);
            if (dropGroupWrapForOneChild && predicates.length === 1) {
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
            const childAfterRemoving = removePredicate(query.predicate, predicate, true);
            return new NQObject({
                ...query,
                predicate: (() => {
                    // If child of the object is an empty group (user deleted the last child),
                    // then I will replace it with an empty rule.
                    // In this case it's ok, since user will still be able to delete NQObject object itself.
                    if (isEmptyGroup(childAfterRemoving)) {
                        return new NQRule({});
                    }
                    // In case child is group with only one predicate,
                    // it should be replaced with the child predicate.
                    if (childAfterRemoving instanceof NQGroup && childAfterRemoving.predicates.length === 1) {
                        return childAfterRemoving.predicates[0];
                    }
                    return childAfterRemoving;
                })(),
            }, query.data);
        }
        if (query.predicate === predicate) {
            return new NQObject({
                ...query,
                predicate: new NQRule({}),
            }, query.data);
        }
        if (query.predicate instanceof NQObject) {
            return new NQObject({
                ...query,
                predicate: removePredicate(query.predicate, predicate),
            }, query.data);
        }
    }

    return query;
};

export default removePredicate;
