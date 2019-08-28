import { predicateTypes } from './constants';
import NQRule from './NQRule';

class NQObject extends NQRule {
    /**
     * @param props {object}
     * @param props[$ID] {string}
     * @param props.predicate {object}
     * @param data {*}
     */
    constructor(props, data = null) {
        super(props, data);
        this.predicate_type = predicateTypes.OBJECT;
        this.predicate = props.predicate;
    }
}

export default NQObject;
