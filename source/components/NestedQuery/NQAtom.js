import { predicateTypes } from './constants';
import NQRule from './NQRule';

class NQAtom extends NQRule {
    /**
     * @param props {object}
     * @param props[$ID] {string}
     * @param props.name {string}
     * @param props.baseRi {string} - resource identifier (arbitrary id, provided by the user)
     * @param props.operator {string}
     * @param props.value {string}
     * @param data {*}
     */
    constructor(props, data = null) {
        super(props, data);
        this.predicate_type = predicateTypes.ATOM;
        this.name = props.name;
        this.baseRi = props.baseRi;
        this.value = props.value;
        this.operator = props.operator;
    }
}

export default NQAtom;
