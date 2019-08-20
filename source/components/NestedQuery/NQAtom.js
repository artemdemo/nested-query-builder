import _get from 'lodash/get';
import uuid from 'uuid/v1';
import { predicateTypes } from './constants';

class NQAtom {
    /**
     * @param props {object}
     * @param props.id {string}
     * @param props.operator {string}
     * @param props.value {string}
     * @param data {*}
     */
    constructor(props, data) {
        this.id = _get(props, 'id', uuid());
        this.predicate_type = predicateTypes.ATOM;
        this.value = _get(props, 'value');
        this.operator = _get(props, 'operator');
        this.data = data;
    }
}

export default NQAtom;
