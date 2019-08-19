import uuid from 'uuid/v1';
import { operatorTypes, predicateTypes } from './constants';

class NQObject {
    constructor({
        operator = operatorTypes.AND,
        id = uuid(),
        predicates = [],
    }) {
        this.operator = operator;
        this.id = id;
        this.predicate_type = predicateTypes.OBJECT;
        this.predicates = predicates;
    }
}

export default NQObject;
