import uuid from 'uuid/v1';
import { predicateTypes, operatorTypes } from './constants';

class NQGroup {
    constructor({
        operator = operatorTypes.AND,
        id = uuid(),
        predicates = [],
    }) {
        this.operator = operator;
        this.predicate_type = predicateTypes.GROUP;
        this.predicates = predicates;
    }
}

export default NQGroup;
