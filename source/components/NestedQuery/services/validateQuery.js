import _isString from 'lodash/isString';
import NQGroup from '../NQGroup';
import NQObject from '../NQObject';
import NQRule from '../NQRule';

/**
 * Validate groups in the given query.
 * In case group is invalid - it will be updated with `valid` parameter of `false`
 * @param query {NQAtom|NQObject|NQGroup|NQRule}
 * @return {NQAtom|NQGroup|NQObject|NQRule}
 */
export const validationRunner = (query) => {
    if (query instanceof NQGroup) {
        if (query.predicates.length < 2) {
            validationRunner.isValid = false;
            return new NQGroup({
                ...query,
                valid: false,
            });
        }
        return new NQGroup({
            ...query,
            predicates: query.predicates.map(validationRunner),
            valid: true,
        });
    }

    if (query instanceof NQRule) {
        return new NQRule({
            ...query,
            valid: false,
        });
    }

    if (query instanceof NQObject && query.predicate instanceof NQGroup) {
        return new NQObject({
            ...query,
            predicate: validationRunner(query.predicate),
        });
    }

    return query;
};

/**
 * @typedef ValidateGroups {object}
 * @property query {NQAtom|NQGroup|NQObject|NQRule}
 * @property isValid {boolean}
 */

/**
 * Validate given query.
 * In case query item is invalid - it will be updated with `valid` parameter of `false`
 * @param query {NQAtom|NQObject|NQGroup}
 * @return ValidateGroups
 */
const validateQuery = (query) => {
    validationRunner.isValid = true;
    return {
        query: validationRunner(query),
        isValid: validationRunner.isValid,
    };
};

export default validateQuery;
