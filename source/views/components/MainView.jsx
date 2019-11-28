import React, { useState } from 'react';
import _get from 'lodash/get';
import events, { eventNames } from '../../services/events';
import NestedQuery from '../../components/NestedQuery/NestedQuery';
import { clearQuery } from '../../components/NestedQuery/services/predicates';
import { loadPredicates } from '../../model/predicates/predicatesReq';

const MainView = () => {
    const [query, setQuery] = useState(null);
    const [rawQuery, setRawQuery] = useState(null);
    const [shouldClearQuery, setShouldClearQuery] = useState(true);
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
                    const baseRi = _get(parentPredicate, 'baseRi', null);
                    return loadPredicates(baseRi);
                }}
                onChange={(query) => {
                    setQuery(query);
                }}
                validateAtomValue={(value, prevAtomObject) => {
                    return false;
                }}
            />
            <hr />
            <div className='form-group form-check'>
                <input
                    type='checkbox'
                    className='form-check-input'
                    id='clearQuery'
                    checked={shouldClearQuery}
                    onChange={() => {
                        setShouldClearQuery(!shouldClearQuery);
                    }}
                />
                <label className='form-check-label' htmlFor='clearQuery'>Clear query</label>
            </div>
            <hr />
            <pre>
                {JSON.stringify(shouldClearQuery ? clearQuery(query) : query, null, 2)}
            </pre>
        </React.Fragment>
    );
};

export default MainView;
