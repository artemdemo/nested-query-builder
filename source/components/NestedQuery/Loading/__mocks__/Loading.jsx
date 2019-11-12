import React from 'react';
import _omit from 'lodash/omit';

const Loading = props => (
    <div data-mock='Loading'>
        {JSON.stringify(_omit(props, 'children'), null, 2)}
        {props.children}
    </div>
);

export default Loading;
