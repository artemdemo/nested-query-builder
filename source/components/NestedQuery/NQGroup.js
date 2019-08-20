import _get from 'lodash/get';
import { predicateTypes, operatorTypes } from './constants';

class NQGroup {
    /**
     * @param props {object}
     * @param props.operator {string}
     * @param props.predicates {array}
     * @param data {*}
     */
    constructor(props, data) {
        this.operator = _get(props, 'operator', operatorTypes.AND);
        this.predicate_type = predicateTypes.GROUP;
        this.predicates = _get(props, 'predicates', []);
        this.data = data;
    }
}

export default NQGroup;
