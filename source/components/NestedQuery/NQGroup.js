import _get from 'lodash/get';
import _isUndefined from 'lodash/isUndefined';
import { predicateTypes, operatorTypes } from './constants';
import NQBaseRule from './NQBaseRule';

class NQGroup extends NQBaseRule {
    /**
     * @param props {object}
     * @param props.group_operator {string}
     * @param props.predicates {array}
     * @param props.valid {boolean} - determine whether atom value is valid or not, default is `true`.
     *                                Group is invalid if it has only one child.
     * @param data {*}
     */
    constructor(props, data = null) {
        super(props, data);
        this.group_operator = _get(props, 'group_operator', operatorTypes.AND);
        this.predicate_type = predicateTypes.GROUP;
        this.predicates = _get(props, 'predicates', []);
        this.valid = _isUndefined(props.valid) ? true : props.valid;
    }
}

export default NQGroup;
