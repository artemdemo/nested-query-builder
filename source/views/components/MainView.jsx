import React from 'react';
import _get from 'lodash/get';
import NestedQuery from '../../components/NestedQuery/NestedQuery';
import { loadPredicates } from '../../model/predicates/loadPredicates';

const MainView = () => {
    return (
        <React.Fragment>
            <NestedQuery
                onRequestRuleData={(parentPredicate) => {
                    const baseRi = _get(parentPredicate, 'data.baseRi', null);
                    return loadPredicates(baseRi);
                }}
            />
        </React.Fragment>
    );
};

export default MainView;
