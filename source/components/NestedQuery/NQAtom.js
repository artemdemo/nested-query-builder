import uuid from 'uuid/v1';
import { predicateTypes } from './constants';

class NQAtom {
    constructor({
        id = uuid(),
        predicates = [],
    }) {
        this.id = id;
        this.predicate_type = predicateTypes.ATOM;
        this.predicates = predicates;
    }
}

export default NQAtom;
