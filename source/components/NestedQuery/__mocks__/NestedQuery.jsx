import React from 'react';

const NestedQuery = props => (
    <div data-mock='NestedQuery'>
        {JSON.stringify(props, null, 2)}
    </div>
);

export default NestedQuery;
