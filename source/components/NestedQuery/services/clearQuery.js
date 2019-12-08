import _omit from 'lodash/omit';
import NQObject from '../NQObject';
import NQGroup from '../NQGroup';

/**
 * Clear custom properties from the query.
 * @param query {NQGroup|NQObject|NQRule}
 * @return {object}
 */
const clearQuery = (query) => {
    const omittedProps = ['_$id', 'data', 'valid'];
    if (query instanceof NQObject) {
        const clearedObj = _omit(query, omittedProps);
        clearedObj.predicate = clearQuery(clearedObj.predicate);
        return clearedObj;
    }
    if (query instanceof NQGroup) {
        const clearedGroup = _omit(query, omittedProps);
        clearedGroup.predicates = clearedGroup.predicates.map(clearQuery);
        return clearedGroup;
    }
    return _omit(query, omittedProps);
};

export default clearQuery;
