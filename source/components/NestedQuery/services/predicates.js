import _without from 'lodash/without';
import NQAtom from '../NQAtom';
import NQObject from '../NQObject';
import NQGroup from '../NQGroup';

export const removePredicate = (predicatesList, predicate) => {
    if (predicatesList.includes(predicate)) {
        return _without(predicatesList, predicate);
    }
    return predicatesList.map((item) => {
        if (item.rules) {
            item.rules = removePredicate(item.rules, predicate);
            return item;
        }
        return item;
    });
};

export const updatePredicate = (query, oldPredicate, newPredicate) => {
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
    if (query === oldPredicate) {
        return new Predicate({
            ...oldPredicate,
            ...newPredicate,
        });
    }
    if (query instanceof NQObject || query instanceof NQGroup) {
        return new Predicate({
            ...query,
            rules: query.rules.map((item) => {
                return updatePredicate(item, oldPredicate, newPredicate);
            }),
        });
    }
    return query;
};
