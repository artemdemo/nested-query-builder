import React, { useState } from 'react';
import _get from 'lodash/get';
import events, { eventNames } from '../../services/events';
import NestedQuery from '../../components/NestedQuery/NestedQuery';
import { loadPredicates, loadAtomOperators } from '../../model/predicates/predicatesReq';

const MainView = () => {
    const [query, setQuery] = useState(null);
    const [rawQuery, setRawQuery] = useState(null);
    events.on(eventNames.SET_QUERY, (rawQuery) => {
        setRawQuery(rawQuery);
    });
    return (
        <React.Fragment>
            <NestedQuery
                query={rawQuery}
                onRequestRuleData={(parentPredicate) => {
                    // Notice, that this function is accepting `parentPredicate`.
                    // It's data about _parent_ element, not actually Selector of the child element.
                    console.log('onRequestRuleData', parentPredicate);
                    const baseRi = _get(parentPredicate, 'baseRi', null);
                    const loadedPredicates = loadPredicates(baseRi);
                    console.log('loadedPredicates', loadedPredicates);
                    return loadedPredicates;
                }}
                onRequestAtomOperators={(parentPredicate, atom) => {
                    console.log('onRequestAtomOperators', parentPredicate, atom);
                    const baseRi = _get(atom, 'baseRi', null);
                    return loadAtomOperators(baseRi);
                }}
                onChange={(query) => {
                    setQuery(query);
                }}
                validateAtomValue={(value, prevAtomObject) => {
                    console.log('validateAtomValue', value, prevAtomObject);
                    return false;
                }}
            />
            <hr />
            <pre>
                {JSON.stringify(query, null, 2)}
            </pre>
        </React.Fragment>
    );
};

export default MainView;
