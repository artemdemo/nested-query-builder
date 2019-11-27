import React from 'react';
import PropTypes from 'prop-types';
import Input from '../../Input/Input';
import NQAtom from '../NQAtom';

/**
 * AtomInput component handling different types of input:
 * - Input
 * - Select
 */
class AtomInput extends React.PureComponent {
    handleChange = (e) => {
        const { onChange } = this.props;
        onChange(e.target.value);
    };

    render() {
        const { data, valid } = this.props;
        return (
            <Input
                value={data.value || ''}
                onChange={this.handleChange}
                valid={valid}
            />
        );
    }
}

AtomInput.propTypes = {
    data: PropTypes.instanceOf(NQAtom).isRequired,
    onChange: PropTypes.func.isRequired,
    valid: PropTypes.bool,
};

AtomInput.defaultProps = {
    valid: true,
};

export default AtomInput;
