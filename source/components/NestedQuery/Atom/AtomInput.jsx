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
        const { data } = this.props;
        return (
            <Input
                value={data.value || ''}
                onChange={this.handleChange}
            />
        );
    }
}

AtomInput.propTypes = {
    data: PropTypes.instanceOf(NQAtom).isRequired,
    onChange: PropTypes.func.isRequired,
};

AtomInput.defaultProps = {};

export default AtomInput;
