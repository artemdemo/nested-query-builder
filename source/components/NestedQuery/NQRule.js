import uuid from 'uuid/v1';
import _get from 'lodash/get';

class NQRule {
    /**
     * @param props {object}
     * @param props.$id {string}
     * @param data {*}
     */
    constructor(props, data) {
        this.$id = _get(props, '$id', uuid());
        if (data) {
            this.data = data;
        }
    }
}

export default NQRule;
