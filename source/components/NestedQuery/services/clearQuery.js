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
    const clearedQuery = _omit(query, omittedProps);
    if (query instanceof NQObject) {
        clearedQuery.predicate = clearQuery(clearedQuery.predicate);
        return clearedQuery;
    }
    if (query instanceof NQGroup) {
        clearedQuery.predicates = clearedQuery.predicates.map(clearQuery);
        return clearedQuery;
    }
    return clearedQuery;
};

export default clearQuery;
