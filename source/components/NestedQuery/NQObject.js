import { predicateTypes } from './constants';
import NQBaseRule from './NQBaseRule';

class NQObject extends NQBaseRule {
    /**
     * @param props {object}
     * @param props[$ID] {string}
     * @param props.predicate {object}
     * @param props.name {string}
     * @param props.baseRi {string} - resource identifier (arbitrary id, provided by the user)
     * @param data {*}
     */
    constructor(props, data = null) {
        super(props, data);
        this.predicate_type = predicateTypes.OBJECT;
        this.predicate = props.predicate;
        this.name = props.name;
        this.baseRi = props.baseRi;
    }
}

export default NQObject;
