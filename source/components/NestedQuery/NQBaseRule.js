import uuid from 'uuid/v4';
import _get from 'lodash/get';

// $ID will be used as inner unique key for rendering.
// So react will not unmount components even if object from data model has been changed.
export const $ID = '_$id';

class NQBaseRule {
    /**
     * @param props {object}
     * @param props[$ID] {string}
     * @param data {*}
     */
    constructor(props, data = null) {
        this[$ID] = _get(props, $ID, uuid());
        if (data) {
            this.data = data;
        }
    }
}

export default NQBaseRule;

