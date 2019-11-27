import React from 'react';
import PropTypes from 'prop-types';
import Select from '../../Select/Select';
import NQAtom from '../NQAtom';

import './AtomOperator.less';

/**
 * Object wrapper for Operator data object
 */
class Operator {
    static fromObject(data) {
        return new Operator(data.name, data.value);
    }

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
        operator: null,
        operators: [],
    };

    componentDidMount() {
        const { operator, data: originalData } = this.props.data;

        if (!operator) {
            const operators = originalData.comparisons.map(name => new Operator(name, name));
            this.setState({
                operator: operators[0],
                operators,
            });
        } else {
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
