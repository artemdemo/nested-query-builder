import React from 'react';
import _omit from 'lodash/omit';

const RuleButtons = props => (
    <div data-mock='RuleButtons'>
        {JSON.stringify(_omit(props, 'children'), null, 2)}
        {props.children}
    </div>
);

export default RuleButtons;
