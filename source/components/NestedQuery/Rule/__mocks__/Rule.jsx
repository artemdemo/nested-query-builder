import React from 'react';
import _omit from 'lodash/omit';

const Rule = props => (
    <div data-mock='Rule'>
        {JSON.stringify(_omit(props, 'children'), null, 2)}
        {props.children}
    </div>
);

export default Rule;
