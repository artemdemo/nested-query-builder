import _without from 'lodash/without';
import _omit from 'lodash/omit';
import { predicateTypes } from '../constants';
import NQRule, { $ID } from '../NQRule';
import NQAtom from '../NQAtom';
import NQObject from '../NQObject';
import NQGroup from '../NQGroup';

/**
 * Receive query and replaces oldPredicate with newPredicate.
 * The result is updated query object, that should replace the previous one.
 * @param query {NQAtom|NQObject|NQGroup}
 * @param oldPredicate {NQAtom|NQObject|NQGroup|NQRule}
 * @param newPredicate {NQAtom|NQObject|NQGroup|NQRule}
 * @return {NQAtom|NQGroup}
 */
export const updatePredicate = (query, oldPredicate, newPredicate) => {
    if (query === oldPredicate) {
        const Predicate = (() => {
            switch (true) {
                case newPredicate instanceof NQAtom:
                    return NQAtom;
                case newPredicate instanceof NQObject:
                    return NQObject;
                case newPredicate instanceof NQGroup:
                    return NQGroup;
                // It could be the case, that I would like to change it back to simple NQRule.
                // For example, when a user delete last child related to the object.
                // In this situation I would like to reset the object itself - so user will select its value again.
                case newPredicate instanceof NQRule:
                    return NQRule;
            }
            return null;
        })();
        try {
            return new Predicate(
                Object.assign(
                    oldPredicate,
                    newPredicate,
                    // $ID will be used as a key, therefore each object should maintain previous $ID value.
                    // This way React will not override it.
                    oldPredicate[$ID] ? { [$ID]: oldPredicate[$ID] } : null,
                ),
                oldPredicate.data,
            );
        } catch (e) {
            // eslint-disable-next-line no-console
            console.log('newPredicate:');
            console.warn(newPredicate);
            throw new Error(e);
        }
    }

    const Predicate = (() => {
        switch (true) {
            case query instanceof NQAtom:
                return NQAtom;
            case query instanceof NQObject:
                return NQObject;
            case query instanceof NQGroup:
                return NQGroup;
        }
        return null;
    })();
    if (query instanceof NQGroup) {
        return new Predicate({
            ...query,
            predicates: query.predicates.map((item) => {
                return updatePredicate(item, oldPredicate, newPredicate);
            }),
        }, query.data);
    }
    if (query instanceof NQObject) {
        return new Predicate({
            ...query,
            predicate: updatePredicate(query.predicate, oldPredicate, newPredicate),
        }, query.data);
    }
    return query;
};

/**
 * Check whether given variable is empty NQGroup.
 * (List of predicates is empty)
 * @param predicate {*}
 * @returns {boolean}
 */
const isEmptyGroup = (predicate) => {
    return predicate instanceof NQGroup && predicate.predicates.length === 0;
};

/**
 * Remove predicate from the given query
 * @param query {NQObject|NQGroup|NQRule} - original query object
 * @param predicate {NQObject|NQRule} - predicate that need to be deleted
 * @returns {NQRule|NQGroup}
 */
export const removePredicate = (query, predicate) => {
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

/**
 * Add given child object to the parent.
 * Will return new parent predicate, that should be placed instead of the former.
 * @param parent {NQObject|NQGroup}
 * @param child {*}
 * @return {NQObject|NQGroup|null}
 */
export const addToParent = (parent, child) => {
    let newPredicate = null;
    if (parent instanceof NQObject) {
        const childPredicate = (() => {
            // If there is defined child predicate in the object and we want to add another one,
            // then we need to wrap it in a group
            if (parent.predicate instanceof NQGroup) {
                return new NQGroup({
                    ...parent.predicate,
                    predicates: [
                        ...parent.predicate.predicates,
                        child,
                    ],
                });
            }
            // In case `parent.predicate` is not a group, and we adding another child,
            // then we need to wrap both of them in a group.
            return new NQGroup({
                predicates: [
                    parent.predicate,
                    child,
                ],
            });
        })();
        newPredicate = new NQObject({
            ...parent,
            predicate: childPredicate,
        }, parent.data);
    } else if (parent instanceof NQGroup) {
        newPredicate = new NQGroup({
            ...parent,
            predicates: [
                ...parent.predicates,
                child,
            ],
            // If user validated query and some group had only 1 rule, then `valid` will be `false`.
            // Here I can safely change it to `true`, since we're adding child to existing group,
            // and each group is created with 1 child by default.
            // Even if user delete the only child, it will be deleted with parent group.
            valid: true,
        }, parent.data);
    }
    return newPredicate;
};

/**
 * Receive query as a simple object and wrap it into NQ objects.
 * @param query {object}
 * @param query.predicate_type {string}
 * @param query.predicate {?object}
 * @param query.predicates {?array}
 */
export const wrapQueryObject = (query) => {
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

/**
 * Clear custom properties from the query.
 * @param query {NQGroup|NQRule}
 * @return {object}
 */
export const clearQuery = (query) => {
    const omittedProps = ['_$id', 'data'];
    if (query instanceof NQObject) {
        const clearedObj = _omit(query, omittedProps);
        clearedObj.predicate = clearQuery(clearedObj.predicate);
        return clearedObj;
    }
    if (query instanceof NQGroup) {
        const clearedGroup = _omit(query, omittedProps);
        clearedGroup.predicates = clearedGroup.predicates.map(clearQuery);
        return clearedGroup;
    }
    return _omit(query, omittedProps);
};
