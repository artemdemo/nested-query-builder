import React from 'react';
import _omit from 'lodash/omit';

const GroupOperator = props => (
    <div data-mock='GroupOperator'>
        {JSON.stringify(_omit(props, 'children'), null, 2)}
        {props.children}
    </div>
);

export default GroupOperator;
