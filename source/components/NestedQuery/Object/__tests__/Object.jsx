import React from 'react';
import _omit from 'lodash/omit';

const Object = props => (
    <div data-mock='Object'>
        {JSON.stringify(_omit(props, 'children'), null, 2)}
        {props.children}
    </div>
);

export default Object;
