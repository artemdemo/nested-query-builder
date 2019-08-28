import _get from 'lodash/get';
import { predicateTypes } from './constants';
import NQRule from './NQRule';

class NQAtom extends NQRule {
    /**
     * @param props {object}
     * @param props[$ID] {string}
     * @param props.operator {string}
     * @param props.value {string}
     * @param data {*}
     */
    constructor(props, data = null) {
        super(props, data);
        this.predicate_type = predicateTypes.ATOM;
        this.value = _get(props, 'value');
        this.operator = _get(props, 'operator');
    }
}

export default NQAtom;
