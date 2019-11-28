import _without from 'lodash/without';
import { predicateTypes } from '../constants';
import NQRule, { $ID } from '../NQRule';
import NQAtom from '../NQAtom';
import NQObject from '../NQObject';
import NQGroup from '../NQGroup';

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
 * Run and remove given predicate.
 * This function will also replace NQGroup or NQGroup with predicate if it was last of their list of childes.
 * @param query {NQObject|NQGroup|NQRule}
 * @param predicate {NQObject|NQRule}
 * @returns {NQGroup|NQObject|*}
 */
const removePredicateRunner = (query, predicate) => {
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
            predicates: query.predicates.map(item => removePredicateRunner(item, predicate)),
        }, query.data);
    }

    if (query instanceof NQObject) {
        if (query.predicate instanceof NQGroup) {
            return new NQObject({
                ...query,
                predicate: removePredicateRunner(query.predicate, predicate),
            }, query.data);
        } else if (query.predicate === predicate) {
            query.predicate = new NQRule({});
        }
    }

    return query;
};

const listEmptyPredicates = (query) => {
    if (query instanceof NQGroup) {
        if (query.predicates.length === 0) {
            listEmptyPredicates.emptyPredicates.push(query);
        } else {
            query.predicates.forEach(item => listEmptyPredicates(item));
        }
    }

    if (query instanceof NQObject && query.predicate instanceof NQGroup) {
        if (query.predicate.predicates.length === 0) {
            listEmptyPredicates.emptyPredicates.push(query);
        } else {
            query.predicate.predicates.forEach(item => listEmptyPredicates(item));
        }
    }
};
// I will store here empty predicates (group or object).
// I'm using this approach since `listEmptyPredicates` will be used recursively
// and I need variable in closure to store data.
// BUT, I'll need manually empty it in order to use again.
listEmptyPredicates.emptyPredicates = [];

/**
 * Remove predicate from the given query
 * @param query {NQObject|NQGroup|NQRule} - original query object
 * @param predicate {NQObject|NQRule} - predicate that need to be deleted
 * @returns {NQRule|NQGroup}
 */
export const removePredicate = (query, predicate) => {
    let resultQuery = removePredicateRunner(query, predicate);
    listEmptyPredicates.emptyPredicates = [];
    listEmptyPredicates(resultQuery);
    const { emptyPredicates } = listEmptyPredicates;

    // Now I need to replace empty object with NQRule and remove empty groups.
    // I will not replace the root query, since root query should stay group no matter what.
    // If there is root group in the list, then list will be of length 1.
    // Therefore I only need to check that there are predicates in the list
    // and the first one is not root query.
    if (emptyPredicates.length > 0 && emptyPredicates[0] !== query) {
        emptyPredicates.forEach((predicate) => {
            if (predicate instanceof NQObject) {
                // Clearing data, otherwise it will pass to new NQRule
                predicate.data = null;
                resultQuery = updatePredicate(resultQuery, predicate, new NQRule({}));
            } else if (predicate instanceof NQGroup) {
                // I can't delete empty group in previous run of `removePredicateRunner`
                // because user can only delete atom and recursion will not allow to remove 2 objects.
                // (after deleting last atom in the group I still will have empty group)
                // Therefore I need GC
                resultQuery = removePredicateRunner(resultQuery, predicate);
            }
        });
    }

    return resultQuery;
};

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
