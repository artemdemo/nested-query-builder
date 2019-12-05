import _isUndefined from 'lodash/isUndefined';
import NQBaseRule from './NQBaseRule';

class NQRule extends NQBaseRule {
    /**
     * @param props {object}
     * @param props[$ID] {string}
     * @param props.valid {boolean} - determine whether atom value is valid or not, default is `true`
     * @param data {*}
     */
    constructor(props, data = null) {
        super(props, data);
        this.valid = _isUndefined(props.valid) ? true : props.valid;
    }
}

export default NQRule;

