import React from 'react';
import PropTypes from 'prop-types';
import _get from 'lodash/get';
import Select from '../../Select/Select';
import NQAtom from '../NQAtom';

import './AtomOperator.less';

/**
 * Object wrapper for Operator data object
 */
class Operator {
    /**
     * Create `Operator` from an object.
     * @param data {object}
     * @param data.name {string}
     * @param data.value {string}
     * @return {Operator}
     */
    static fromObject(data) {
        return new Operator(data.name, data.value);
    }

    /**
     * Constructor
     * @param name {string}
     * @param value {string}
     */
    constructor(name, value) {
        this.name = name;
        this.value = value;
    }
}

/**
 * Atom operator component
 */
class AtomOperator extends React.PureComponent {
    state = {
        prevData: null,
        operator: null,
        operators: [],
    };

    static getDerivedStateFromProps(props, state) {
        if (props.data !== state.prevData) {
            const { operator: operatorName } = props.data;
            const comparisons = _get(props.data, 'data.comparisons', []);
            const operators = comparisons.map(name => new Operator(name, name));
            const operator = (() => {
                if (operatorName && operators.length > 0) {
                    return operators.find(item => item.name === operatorName);
                }
                return new Operator(operatorName, operatorName);
            })();
            return {
                operators,
                operator,
                prevData: props.data,
            };
        }
        return null;
    }

    componentDidMount() {
        const { operator } = this.props.data;

        if (operator) {
            this.setState({
                operator: new Operator(operator, operator),
            });
        }
    }

    onChangeOperator = (operator) => {
        const { onChange } = this.props;
        this.setState({
            operator,
        }, () => {
            onChange(operator);
        });
    };

    render() {
        if (this.state.operators.length === 0) {
            return (
                <span
                    className='mr-1 atom-operator-placeholder form-control'
                >
                    {_get(this.state, 'operator.name', '')}
                </span>
            );
        }
        return (
            <Select
                className='mr-1'
                list={this.state.operators}
                value={this.state.operator}
                onChange={this.onChangeOperator}
            />
        );
    }
}

AtomOperator.propTypes = {
    data: PropTypes.instanceOf(NQAtom).isRequired,
    onChange: PropTypes.func.isRequired,
};

AtomOperator.defaultProps = {};

export default AtomOperator;
