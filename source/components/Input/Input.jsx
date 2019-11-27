import React from 'react';
import PropTypes from 'prop-types';
import classnames from 'classnames';

import './Input.less';

const Input = (props) => {
    const { value, onChange, disabled, valid } = props;
    return (
        <input
            value={value}
            onChange={onChange}
            className={classnames({
                'form-control input': true,
                'is-invalid': !valid,
            })}
            disabled={disabled}
        />
    );
};

Input.propTypes = {
    value: PropTypes.string,
    onChange: PropTypes.func,
    disabled: PropTypes.bool,
    valid: PropTypes.bool,
};

Input.defaultProps = {
    value: undefined,
    onChange: undefined,
    disabled: false,
    valid: true,
};

export default Input;
