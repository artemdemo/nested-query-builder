import NQObject from '../NQObject';
import NQGroup from '../NQGroup';

/**
 * Add given child object to the parent.
 * Will return new parent predicate, that should be placed instead of the former.
 * @param parent {NQObject|NQGroup|*}
 * @param child {*}
 * @return {NQObject|NQGroup|null}
 */
const addToParent = (parent, child) => {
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

export default addToParent;
