import React from 'react';

import './Object.less';

const ObjectComponent = props => (
    <div className='object'>
        {props.children}
    </div>
);

export default ObjectComponent;
