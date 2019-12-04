import NQGroup from '../NQGroup';
import NQObject from '../NQObject';

/**
 * Validate groups in the given query.
 * In case group is invalid - it will be updated with `valid` parameter of `false`
 * @param query {NQAtom|NQObject|NQGroup}
 * @return {NQAtom|NQGroup|NQObject}
 */
export const validateGroupsRunner = (query) => {
    if (query instanceof NQGroup) {
        if (query.predicates.length < 2) {
            validateGroupsRunner.isValid = false;
            return new NQGroup({
                ...query,
                valid: false,
            });
        }
        return new NQGroup({
            ...query,
            predicates: query.predicates.map(validateGroupsRunner),
            valid: true,
        });
    }

    if (query instanceof NQObject) {
        if (query.predicate instanceof NQGroup ||
            query.predicate instanceof NQObject) {
            return validateGroupsRunner(query.predicate);
        }
    }

    return query;
};

/**
 * @typedef ValidateGroups {object}
 * @property query {NQAtom|NQGroup|NQObject}
 * @property isValid {boolean}
 */

/**
 * Validate groups in the given query.
 * In case group is invalid - it will be updated with `valid` parameter of `false`
 * @param query {NQAtom|NQObject|NQGroup}
 * @return ValidateGroups
 */
const validateGroups = (query) => {
    validateGroupsRunner.isValid = true;
    return {
        query: validateGroupsRunner(query),
        isValid: validateGroupsRunner.isValid,
    };
};

export default validateGroups;
