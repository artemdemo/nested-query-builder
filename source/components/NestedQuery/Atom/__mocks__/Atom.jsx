import React from 'react';
import _omit from 'lodash/omit';

const Atom = props => (
    <div data-mock='Atom'>
        {JSON.stringify(_omit(props, 'children'), null, 2)}
        {props.children}
    </div>
);

export default Atom;
