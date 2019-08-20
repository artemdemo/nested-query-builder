import uuid from 'uuid/v1';
import _get from 'lodash/get';
import { operatorTypes, predicateTypes } from './constants';

class NQObject {
    /**
     * @param props {object}
     * @param props.id {string}
     * @param props.operator {string}
     * @param props.predicates {array}
     * @param data {*}
     */
    constructor(props, data) {
        this.id = _get(props, 'id', uuid());
        this.operator = _get(props, 'operator', operatorTypes.AND);
        this.predicate_type = predicateTypes.OBJECT;
        this.predicates = _get(props, 'predicates', []);
        this.data = data;
    }
}

export default NQObject;
