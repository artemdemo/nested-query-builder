import NQAtom from '../NQAtom';
import NQObject from '../NQObject';
import NQGroup from '../NQGroup';
import NQRule from '../NQRule';
import { $ID } from '../NQBaseRule';

/**
 * Receive query and replaces oldPredicate with newPredicate.
 * The result is updated query object, that should replace the previous one.
 * @param query {NQAtom|NQObject|NQGroup}
 * @param oldPredicate {NQAtom|NQObject|NQGroup|NQRule}
 * @param newPredicate {NQAtom|NQObject|NQGroup|NQRule}
 * @return {NQAtom|NQGroup}
 */
const updatePredicate = (query, oldPredicate, newPredicate) => {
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

export default updatePredicate;
