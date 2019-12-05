import React from 'react';
import PropTypes from 'prop-types';
import _get from 'lodash/get';
import AtomOperator from './AtomOperator';
import AtomInput from './AtomInput';
import NQAtom from '../NQAtom';

import './Atom.less';

/**
 * Atom component
 */
class Atom extends React.PureComponent {
    state = {
        operator: null,
        value: '',
        isValid: true,
    };

    /**
     * Handle operator change
     * @param operator {Operator}
     */
    onChangeOperator = (operator) => {
        this.setState({
            operator,
        }, this.updateParent);
    };

    /**
     * Handle value change
     * @param value {string}
     */
    onChangeValue = (value) => {
        const { validateValue, data } = this.props;
        this.setState({
            value,
            isValid: validateValue(value, data),
        }, this.updateParent);
    };

    updateParent = () => {
        const { onChange, data } = this.props;
        onChange(data, {
            value: this.state.value,
            operator: _get(this.state, 'operator.value', data.operator),
            valid: this.state.isValid,
        });
    };

    render() {
        const { data } = this.props;
        return (
            <div className='predicate-atom'>
                <AtomOperator
                    data={data}
                    onChange={this.onChangeOperator}
                />
                <AtomInput
                    data={data}
                    onChange={this.onChangeValue}
                    valid={this.state.isValid}
                />
            </div>
        );
    }
}

Atom.propTypes = {
    data: PropTypes.instanceOf(NQAtom).isRequired,
    onChange: PropTypes.func.isRequired,
    validateValue: PropTypes.func,
};

Atom.defaultProps = {
    validateValue: null,
};

export default Atom;
