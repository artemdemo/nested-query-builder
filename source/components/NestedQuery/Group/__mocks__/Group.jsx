import React from 'react';
import _omit from 'lodash/omit';

const Group = props => (
    <div data-mock='Group'>
        {JSON.stringify(_omit(props, 'children'), null, 2)}
        {props.children}
    </div>
);

export default Group;
