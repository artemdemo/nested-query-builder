import React from 'react';
import PropTypes from 'prop-types';

import './Input.less';

const Input = (props) => {
    const { value, onChange, disabled } = props;
    return (
        <input
            value={value}
            onChange={onChange}
            className='form-control input'
            disabled={disabled}
        />
    );
};

Input.propTypes = {
    value: PropTypes.string,
    onChange: PropTypes.func,
    disabled: PropTypes.bool,
};

Input.defaultProps = {
    value: undefined,
    onChange: undefined,
    disabled: false,
};

export default Input;
