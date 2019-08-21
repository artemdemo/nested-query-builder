import _get from 'lodash/get';
import _without from 'lodash/without';
import NQAtom from '../NQAtom';
import NQObject from '../NQObject';
import NQGroup from '../NQGroup';
import NQRule from '../NQRule';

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
            return new Predicate(
                Object.assign(
                    oldPredicate,
                    newPredicate,
                    // `$id` will be used as key, therefore each object should maintain previous `$id` value.
                    // This way React will not override it.
                    oldPredicate.$id ? { $id: oldPredicate.$id } : null,
                    // If there is no `predicates` in the list, then I'm adding general `NQRule`
                    // This will be placeholder for the next selection
                    _get(newPredicate, 'predicates.length') === 0 ?
                        { predicates: [new NQRule({})] } :
                        null,
                ),
                oldPredicate.data,
            );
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
