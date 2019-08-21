import _get from 'lodash/get';
import { predicateTypes, operatorTypes } from './constants';
import NQRule from './NQRule';

class NQGroup extends NQRule {
    /**
     * @param props {object}
     * @param props.operator {string}
     * @param props.predicates {array}
     * @param data {*}
     */
    constructor(props, data = null) {
        super(props, data);
        this.operator = _get(props, 'operator', operatorTypes.AND);
        this.predicate_type = predicateTypes.GROUP;
        this.predicates = _get(props, 'predicates', []);
    }
}

export default NQGroup;
