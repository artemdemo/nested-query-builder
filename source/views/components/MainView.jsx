import React, { useState } from 'react';
import _get from 'lodash/get';
import NestedQuery from '../../components/NestedQuery/NestedQuery';
import { loadPredicates } from '../../model/predicates/loadPredicates';

const MainView = () => {
    const [query, setQuery] = useState(null);
    return (
        <React.Fragment>
            <NestedQuery
                onRequestRuleData={(parentPredicate) => {
                    const baseRi = _get(parentPredicate, 'data.baseRi', null);
                    return loadPredicates(baseRi);
                }}
                onChange={query => setQuery(query)}
            />
            <hr />
            <pre>
                {JSON.stringify(query, null, 2)}
            </pre>
        </React.Fragment>
    );
};

export default MainView;
