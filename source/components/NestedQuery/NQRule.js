import uuid from 'uuid/v1';

class NQRule {
    constructor({
        id = uuid(),
    }) {
        this.id = id;
    }
}

export default NQRule;
