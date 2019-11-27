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

    onChangeOperator = (operator) => {
        this.setState({
            operator,
        }, this.updateParent);
    };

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

    requestOperators = () => {
        const { data, onRequestOperators } = this.props;
        return onRequestOperators(data);
    };

    render() {
        const { data } = this.props;
        return (
            <div className='predicate-atom'>
                <AtomOperator
                    operatorName={data.operator}
                    onChange={this.onChangeOperator}
                    onRequestOperators={this.requestOperators}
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
    onRequestOperators: PropTypes.func.isRequired,
    validateValue: PropTypes.func,
};

Atom.defaultProps = {
    validateValue: null,
};

export default Atom;
