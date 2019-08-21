import _without from 'lodash/without';
import NQAtom from '../NQAtom';
import NQObject from '../NQObject';
import NQGroup from '../NQGroup';

export const removePredicate = (predicatesList, predicate) => {
    if (predicatesList.includes(predicate)) {
        return _without(predicatesList, predicate);
    }
    return predicatesList.map((item) => {
        if (item.predicates) {
            item.predicates = removePredicate(item.predicates, predicate);
            return item;
        }
        return item;
    });
};

export const updatePredicate = (query, oldPredicate, newPredicate) => {
    const Predicate = (() => {
        switch (true) {
            case newPredicate instanceof NQAtom:
                return NQAtom;
            case newPredicate instanceof NQObject:
                return NQObject;
            case newPredicate instanceof NQGroup:
                return NQGroup;
        }
        return null;
    })();
    if (query === oldPredicate) {
        try {
            return new Predicate({
                ...oldPredicate,
                ...newPredicate,
                // `$id` will be used as key, therefore each object should maintain previous `$id` value.
                // This way React will not override it.
                ...{ $id: oldPredicate.$id },
            }, oldPredicate.data);
        } catch (e) {
            console.warn(query);
            throw new Error(e);
        }
    }
    if (query instanceof NQObject || query instanceof NQGroup) {
        return new Predicate({
            ...query,
            predicates: query.predicates.map((item) => {
                return updatePredicate(item, oldPredicate, newPredicate);
            }, oldPredicate.data),
        });
    }
    return query;
};
