import React from 'react';
import PropTypes from 'prop-types';

import './Input.less';

const Input = (props) => {
    const { value, onChange } = props;
    return (
        <input
            value={value}
            onChange={onChange}
            className='form-control input'
        />
    );
};

Input.propTypes = {
    value: PropTypes.string,
    onChange: PropTypes.func,
};

Input.defaultProps = {
    value: undefined,
    onChange: undefined,
};

export default Input;
