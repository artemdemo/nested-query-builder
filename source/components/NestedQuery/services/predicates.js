import _without from 'lodash/without';
import NQAtom from '../NQAtom';
import NQObject from '../NQObject';
import NQGroup from '../NQGroup';

export const removePredicate = (query, predicate) => {
    if (query instanceof NQGroup) {
        if (query.predicates.includes(predicate)) {
            const predicates = _without(query.predicates, predicate);
            return new NQGroup({
                ...query,
                predicates,
            }, query.data);
        }
        return new NQGroup({
            ...query,
            predicates: query.predicates.map(item => removePredicate(item, predicate, true)),
        }, query.data);
    }

    if (query instanceof NQObject && query.predicate instanceof NQGroup) {
        return new NQObject({
            ...query,
            predicate: removePredicate(query.predicate, predicate),
        }, query.data);
    }

    return query;
};

const isInstanceOfNQ = (predicate) => {
    return predicate instanceof NQAtom ||
        predicate instanceof NQGroup ||
        predicate instanceof NQObject;
};

export const updatePredicate = (query, oldPredicate, newPredicate) => {
    if (query === oldPredicate) {
        const Predicate = (() => {
            // There are 2 scenarios of predicate updating:
            // 1. Update existing predicate _without_ changing its class.
            //    In this case I would like to send simple object in `newPredicate`.
            // 2. Replace predicate with new class.
            //    This will happen when I'm replacing NQRule placeholder.
            // The solution is - if I can use class from `newPredicate` I'll do it.
            // If no - I'll use class from `oldPredicate`.
            const predicate = isInstanceOfNQ(newPredicate) ? newPredicate : oldPredicate;
            switch (true) {
                case predicate instanceof NQAtom:
                    return NQAtom;
                case predicate instanceof NQObject:
                    return NQObject;
                case predicate instanceof NQGroup:
                    return NQGroup;
            }
            return null;
        })();
        try {
            return new Predicate(
                Object.assign(
                    oldPredicate,
                    newPredicate,
                    // `$id` will be used as key, therefore each object should maintain previous `$id` value.
                    // This way React will not override it.
                    oldPredicate.$id ? { $id: oldPredicate.$id } : null,
                ),
                oldPredicate.data,
            );
        } catch (e) {
            console.warn(query);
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

export const addToParent = (parent, child) => {
    let newPredicate = null;
    if (parent instanceof NQObject) {
        newPredicate = new NQObject({
            ...parent,
            // Here I'm assuming that `predicate` property of NQObject is a group.
            // It's true in current implementation, but not necessary true in the general case.
            predicate: new NQGroup({
                ...parent.predicate,
                predicates: [
                    ...parent.predicate.predicates,
                    child,
                ],
            }),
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
