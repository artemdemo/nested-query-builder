import _get from 'lodash/get';
import NQGroup from '../NQGroup';
import NQObject from '../NQObject';
import NQRule from '../NQRule';
import NQAtom from '../NQAtom';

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
            }, query.data);
        }
        return new NQGroup({
            ...query,
            predicates: query.predicates.map(validationRunner),
            valid: true,
        }, query.data);
    }

    // If there is a NQRule it invalidates the whole query.
    // Because NQRule is a placeholder object for other types: NQAtom, NQObject.
    // I'm not invalidating it by default, because user may change it after adding,
    // and if I will mark it as error right away, it will make unpleasant UX.
    if (query instanceof NQRule) {
        validationRunner.isValid = false;
        return new NQRule({
            ...query,
            valid: false,
        });
    }

    // This is general check, only validates whether NQAtom is empty.
    // The exact value validation should be done by `validateAtomValue` of `NestedQuery`.
    if (query instanceof NQAtom && _get(query, 'value', '') === '') {
        validationRunner.isValid = false;
        return new NQAtom({
            ...query,
            valid: false,
        }, query.data);
    }

    if (query instanceof NQObject && query.predicate instanceof NQGroup) {
        return new NQObject({
            ...query,
            predicate: validationRunner(query.predicate),
        }, query.data);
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
