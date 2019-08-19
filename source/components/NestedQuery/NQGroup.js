import { predicateTypes, operatorTypes } from './constants';

class NQGroup {
    constructor({
        operator = operatorTypes.AND,
        predicates = [],
    }) {
        this.operator = operator;
        this.predicate_type = predicateTypes.GROUP;
        this.predicates = predicates;
    }
}

export default NQGroup;
