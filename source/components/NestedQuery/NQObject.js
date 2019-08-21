import _get from 'lodash/get';
import { operatorTypes, predicateTypes } from './constants';
import NQRule from './NQRule';

class NQObject extends NQRule {
    /**
     * @param props {object}
     * @param props.$id {string}
     * @param props.operator {string}
     * @param props.predicates {array}
     * @param data {*}
     */
    constructor(props, data) {
        super(props, data);
        this.operator = _get(props, 'operator', operatorTypes.AND);
        this.predicate_type = predicateTypes.OBJECT;
        this.predicates = _get(props, 'predicates', []);
    }
}

export default NQObject;
